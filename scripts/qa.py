#!/usr/bin/env python3
"""Verifica textos e diagramas dos slides após cada avanço.

Instalação (Python 3.10 ou superior)
    python -m pip install playwright
    python -m playwright install chromium

Na raiz do projeto
    python scripts/qa.py
    python scripts/qa.py http://localhost:4173/ --out /tmp/qa.json
    python scripts/qa.py --only ontologia,grafo --screenshots /tmp/capturas

O Chrome gerenciado pelo Playwright pode ser substituído via CHROMIUM_PATH.
A saída 1 indica ocorrências que precisam de revisão. Conte palavras que
contêm letras ou números, incluindo títulos e código, sem a paginação.
O contraste usa cores sólidas. As capturas servem para conferir os traços,
o recorte dos retratos e os detalhes de composição que exigem olhar humano.
As animações de transição devem ser verificadas à parte no modo normal.
"""
import argparse
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


# Inspect rendered HTML and SVG in the current slide after the last animation frame.
# At 0.8× and 1.2×, text node line boxes can be taller than the glyphs. Use actual
# font metrics for ink intersections, and scroll dimensions for clipping risks.
MEASURE = r"""
async ([index, fragment, choice, target]) => {
  Reveal.slide(index, 0, fragment);
  const slide = Reveal.getCurrentSlide();
  const all = (selector, root=slide) => [...root.querySelectorAll(selector)];
  const options = all('button[data-preset], button[data-result]');
  if (options.length) options[choice].click();
  await new Promise(requestAnimationFrame);
  await document.fonts.ready;
  const issues = new Set(), fonts = new Set(), boxes = [];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  const cache = new Map();
  const rgb = css => {
    if (!cache.has(css)) {
      ctx.clearRect(0,0,1,1);
      ctx.fillStyle = css;
      ctx.fillRect(0,0,1,1);
      const [r,g,b,a] = ctx.getImageData(0,0,1,1).data;
      cache.set(css,[r,g,b,a/255]);
    }
    return cache.get(css);
  };
  const mix = (fg,bg,a=1) => bg.slice(0,3).map((v,i) => v+(fg[i]-v)*a*(fg[3]??1));
  const lum = color => color.slice(0,3).reduce((sum,byte,i) => {
    const x = byte/255;
    return sum + [0.2126,0.7152,0.0722][i]*(x <= 0.04045 ? x/12.92 : ((x+0.055)/1.055)**2.4);
  },0);
  const styles = new Map();
  const style = el => {
    if (!styles.has(el)) styles.set(el, getComputedStyle(el));
    return styles.get(el);
  };
  function parents(el) {
    const chain = [];
    for (let a = el; a; a = a.parentElement) chain.unshift(a);
    return chain;
  }
  function opacity(el) {
    if (style(el).visibility !== 'visible') return 0;
    return parents(el).reduce((op,node) => op*Number(style(node).opacity),1);
  }
  const frame = slide.getBoundingClientRect(), scale = frame.width/slide.offsetWidth;
  const safe = {left: frame.left+.1*frame.width, top: frame.top+.1*frame.height,
    right: frame.right-.1*frame.width, bottom: frame.bottom-.1*frame.height};
  const rect = el => el.getBoundingClientRect();
  const outside = (r, bound) => Math.max(bound.left-r.left, bound.top-r.top,
    r.right-bound.right, r.bottom-bound.bottom);
  const overlaps = (a,b) => Math.min(Math.min(a.right,b.right)-Math.max(a.left,b.left),
    Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
  const tag = e => e.id ? '#' + e.id : e.localName + (e.classList[0] ? '.'+e.classList[0] : '');
  const label = t => t.replace(/\s+/gu,' ').trim().slice(0,37);
  const issue = (type,desc) => issues.add(type + ' ' + desc);
  const props = all('svg :is(rect,circle,ellipse,path,polygon,line,polyline)')
    .filter(n => !n.closest('marker,defs,clipPath,mask') && opacity(n) > 0.005)
    .map(el => ({el, r: rect(el), inverse: el.getScreenCTM()?.inverse(), css:style(el)}))
    .filter(n => n.inverse);
  const contains = (r,x,y) => x>=r.left && x<=r.right && y>=r.top && y<=r.bottom;
  function paint(el,r) {
    // Include each ancestor's opacity and background, and all preceding SVG
    // fills at the label centre. Slides use flat colours and solid diagram nodes.
    const svg = el.closest('svg');
    const layers = [];
    for(const node of parents(el)) {
      const css = style(node);
      layers.push([rgb(css.backgroundColor),Number(css.opacity)]);
      if (node === svg) {
        const x=(r.left+r.right)/2, y=(r.top+r.bottom)/2;
        for (const g of props) {
          if (g.el.ownerSVGElement!==svg || !(g.el.compareDocumentPosition(el) & 4) ||
            g.css.fill==='none' || !contains(g.r,x,y)) continue;
          if (!g.el.isPointInFill(new DOMPoint(x,y).matrixTransform(g.inverse))) continue;
          const f=rgb(g.css.fill);
          layers.push([[...f.slice(0,3),f[3]*Number(g.css.fillOpacity)*opacity(g.el)/opacity(svg)],1]);
        }
      }
    }
    const fg=rgb(svg ? style(el).fill : style(el).color);
    const bg = layers.reduce((c,[fill,a])=>mix(fill,c,a),[255,255,255]);
    const alpha = opacity(el)*(svg?Number(style(el).fillOpacity):1);
    const fgY = lum(mix(fg,bg,alpha)), bgY = lum(bg);
    return (Math.max(fgY,bgY)+.05)/(Math.min(fgY,bgY)+.05);
  }
  function checkBounds(r,el,text) {
    if (outside(r,safe)>1) issue('margem',text);
    if (outside(r,frame)>1) issue('corte',text);
    for (let a=el; a && a!==slide; a=a.parentElement) {
      const s=style(a);
      if (s.overflowX==='visible' && s.overflowY==='visible') continue;
      const b = rect(a);
      if ((s.overflowX!=='visible' && (r.left<b.left-1 || r.right>b.right+1)) ||
          (s.overflowY!=='visible' && (r.top<b.top-1 || r.bottom>b.bottom+1)))
        issue('corte',tag(a)+' / '+text);
    }
  }
  // RevealHighlight creates one copy of the same code per step, stacking
  // opaque fragments on top. Count only layers that still contribute pixels.
  const covered = new Set();
  for(const block of all('pre')) {
    const layers=all('code.hljs[data-line-numbers]',block).filter(c=>opacity(c)>.005);
    for(const [i,back] of layers.entries()) {
      const painted = layers.slice(i+1).some(front => opacity(front)>.99 &&
        rgb(style(front).backgroundColor)[3]>.99 &&
        outside(rect(back),rect(front))<=1 && back.textContent===front.textContent);
      if(painted) covered.add(back);
    }
  }
  let words=0, minRatio=Infinity, minSize=Infinity;
  const walker = document.createTreeWalker(slide,NodeFilter.SHOW_TEXT);
  let n;
  while ((n=walker.nextNode())) {
    const el=n.parentElement, st=style(el), raw=n.textContent;
    if (!raw.trim() || el.closest('aside,script,style,defs,title,desc,clipPath,mask,marker') ||
      opacity(el)<0.005 || st.display==='none' || covered.has(el.closest('code'))) continue;
    const name=label(raw), svg=el.closest('svg');
    const sy=svg ? Math.hypot(el.getScreenCTM().c,el.getScreenCTM().d) : scale;
    const fs=parseFloat(st.fontSize);
    const fontSize=fs*sy/scale;
    ctx.font=st.fontStyle+' '+st.fontWeight+' '+st.fontSize+' '+st.fontFamily;
    let ratio=Infinity;
    for(const match of raw.matchAll(/\S+/gu)) {
      const val=match[0];
      const range=new Range();
      range.setStart(n,match.index);
      range.setEnd(n,match.index+val.length);
      const segments = [...range.getClientRects()].filter(r=>r.height>0 && r.width>0);
      if (!segments.length) continue;
      if (/[\p{L}\p{N}]/u.test(val) && !el.closest('button.tag')) words++;
      const m = ctx.measureText(st.textTransform==='uppercase'? val.toLocaleUpperCase('pt') : val);
      for (const r of segments) {
        const pixels=r.height/(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent);
        const baseline=r.top + m.fontBoundingBoxAscent*pixels;
        const ink={left:r.left, right:r.right,
          top:baseline-m.actualBoundingBoxAscent*pixels,
          bottom:baseline+m.actualBoundingBoxDescent*pixels};
        checkBounds(ink,el,name);
        boxes.push({el,n,ink,name,svg});
        ratio=Math.min(ratio,paint(el,r));
      }
    }
    if (!Number.isFinite(ratio)) continue;
    fonts.add(+fontSize.toFixed(1));
    minSize=Math.min(minSize,fontSize);
    minRatio=Math.min(ratio,minRatio);
    if (ratio+.0001<target) issue('contraste',ratio.toFixed(2)+' / '+name);
  }
  for (const [i,b] of boxes.entries()) {
    for (const a of boxes.slice(0,i)) {
      if (overlaps(a.ink,b.ink) <= 1.5) continue;
      issue('colisão', a.name+' × '+b.name);
    }
  }
  for (const img of all('img')) {
    if(!opacity(img) || !rect(img).width) continue;
    const name=img.alt||img.getAttribute('src')?.split('/').pop()||'img';
    if (!img.naturalWidth) issue('imagem ausente',label(name));
    // A circular portrait intentionally crops its photo.
    const boundary=img.closest('.portrait') || img;
    checkBounds(rect(boundary),boundary,label(name));
    for (const b of boxes) if (overlaps(rect(boundary),b.ink)>2) issue('imagem/texto',label(name)+' × '+b.name);
  }
  for (const g of props) {
    if (g.css.fill==='none' && g.css.stroke==='none') continue;
    checkBounds(g.r,g.el,tag(g.el));
    if (g.css.stroke==='none' || !parseFloat(g.css.strokeWidth)) continue;
    // A visible line through a label is likely a misrouted connector. Account
    // for opaque node fills drawn on top of earlier edges.
    const samples=Math.ceil(g.el.getTotalLength()/2);
    const peers=boxes.filter(b=>b.svg===g.el.ownerSVGElement &&
      g.r.left<b.ink.right && g.r.right>b.ink.left && g.r.top<b.ink.bottom && g.r.bottom>b.ink.top);
    if (!peers.length) continue;
    const matrix=g.el.getScreenCTM();
    const cover=props.filter(f => f.css.fill!=='none' && opacity(f.el)>.98 &&
      f.el.ownerSVGElement===g.el.ownerSVGElement && (g.el.compareDocumentPosition(f.el)&4));
    for(let i=0;i<=samples && samples;i++){
      const {x,y}=g.el.getPointAtLength(i/2).matrixTransform(matrix);
      const found=peers.find(({ink})=>x>ink.left+1.5 && x<ink.right-1.5 && y>ink.top+1.5 && y<ink.bottom-1.5);
      if(!found || cover.some(f => contains(f.r,x,y) && f.el.isPointInFill(new DOMPoint(x,y).matrixTransform(f.inverse)))) continue;
      issue('traço/texto',tag(g.el)+' × '+found.name);
      break;
    }
  }
  for (const el of all('pre,code,.program,[data-line-numbers],.face')) {
    if(!opacity(el) || el.clientWidth===0) continue;
    const dx=el.scrollWidth-el.clientWidth, dy=el.scrollHeight-el.clientHeight;
    if (dx>1 || dy>1) issue('overflow',tag(el)+' (+'+dx+' × +'+dy+')');
  }
  const count = new Set(all('.fragment.visible').map(f=>Number(f.dataset.fragmentIndex))).size;
  if (count !== fragment+1) issue('fragmentos',count+' de '+(fragment+1));
  if (words>35) issue('palavras',String(words));
  if (!boxes.length) issue('texto ausente',slide.id);
  return {id:slide.id, n:index+1, step:fragment+1, choice, words, fonts:[...fonts],
    size:+minSize.toFixed(2), contrast:+minRatio.toFixed(3), issues:[...issues]};
}
"""


def audit(browser, args, width, height):
    page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(args.url, wait_until="load", timeout=45000)
    page.wait_for_function('window.Reveal && Reveal.isReady()', timeout=12000)
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.allSettled([...document.images].map(i=>i.decode()))")
    page.add_style_tag(content="*,*::before,*::after{animation:none!important;transition:none!important}")
    slides = page.evaluate("""() => {
      Reveal.configure({transition:'none',autoAnimate:false});
      return Reveal.getSlides().map(s=>({
         id:s.id,
         stages:[-1,...new Set([...s.querySelectorAll('.fragment')].map(e=>Number(e.dataset.fragmentIndex)))],
         choices:Math.max(1,s.querySelectorAll('button[data-preset], button[data-result]').length)
      }));
    }""")
    rows = []
    for i, slide in enumerate(slides):
        if args.only and slide["id"] not in args.only.split(","):
            continue
        for fragment in sorted(slide["stages"]):
            for choice in range(slide["choices"]):
                row = page.evaluate(MEASURE, [i, fragment, choice, args.contrast])
                if row['id'] != slide['id']:
                    raise RuntimeError(f"Slide incorreto {row['id']} em {i+1}")
                rows.append(row)
                if args.screenshots:
                    path = f"{width}-{i+1:02d}-{slide['id']}-{fragment+1}-{choice}.png"
                    page.screenshot(path=args.screenshots / path)
    page.close()
    if errors:
        raise RuntimeError(errors)
    if not rows:
        raise ValueError('Nenhum slide encontrado.')
    return rows


def summarize(rows, width, height):
    ids = list(dict.fromkeys(r['id'] for r in rows))
    print(f"{width}×{height} / {len(ids)} slides / {len(rows)} estados")
    total, failures = 0, 0
    for key in ids:
        current = [r for r in rows if r["id"] == key]
        words = max(r["words"] for r in current)
        total += words
        errors = sorted({issue for r in current for issue in r["issues"]})
        failures += bool(errors)
        if errors:
            print(f"  {key} ({words}) — " + " | ".join(errors[:7]) + (f" e {len(errors)-7} mais" if len(errors)>7 else ""))
    size = min((r["size"] for r in rows if r["size"] is not None), default=0)
    contrast = min((r["contrast"] for r in rows if r["contrast"] is not None), default=0)
    print(f"  Palavras (máximo por slide somado) {total}, menor fonte {size:g} px lógicos, "
          f"menor contraste {contrast:.2f}, slides com ocorrência {failures}.")
    return failures


def main():
    parser = argparse.ArgumentParser(description="Verifica o palco Reveal em 720p e 1080p.")
    parser.add_argument("url", nargs="?", help="URL do servidor local ou caminho do index.html")
    parser.add_argument("--out", type=Path, help="Relatório JSON opcional")
    parser.add_argument("--screenshots", type=Path, help="Diretório opcional das capturas")
    parser.add_argument("--contrast", type=float, default=7.0, help="Contraste mínimo do texto")
    parser.add_argument("--only", help="IDs de slides separados por vírgula")
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    if not args.url:
        args.url = str(Path(__file__).resolve().parents[1] / "index.html")
    if not args.url.startswith(("http:", "https:", "file:")):
        args.url = Path(args.url).resolve(strict=True).as_uri()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        report = {}
        failures = 0
        for width, height in ((1280, 720), (1920, 1080)):
            rows = audit(browser, args, width, height)
            failures += summarize(rows, width, height)
            report[str(width)] = rows
        browser.close()
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    raise SystemExit(int(failures > 0))


if __name__ == '__main__':
    main()
