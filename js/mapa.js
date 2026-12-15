/* Renderiza a versão de leitura com a mesma fonte de dados e o mesmo HTML do palco. */
function mostrarMapa({slides,notes,plan,asClock,pad,esc,formatParagraph}) {
  const ensaio=notes.length>0;
  if(!ensaio)notes=slides.map((s,i)=>({
    id:s.id,title:s.dataset.title,start:plan[i].start,seconds:Number(s.dataset.seconds),
    time:Number(s.dataset.seconds)+' s'
  }));
  document.title='Mapa da palestra · Além do Prompt';
  document.documentElement.className='mapa';
  // Desativar o CSS de projeção do Reveal preserva a tipografia do tema nas prévias.
  document.querySelectorAll('link[href*="reveal.css"],style[media="screen"]').forEach(el=>el.remove());
  const css=document.createElement('style');
  css.textContent=`
    .mapa,.mapa body{color-scheme:light;height:auto;width:auto;overflow:visible;background:#f6f7fb;color:#0c1125}
    .mapa body{font:18px/1.53 var(--body);--brand:#1239e2}
    .mapa .book{margin:auto;max-width:1440px;padding:0 clamp(18px,5vw,80px)}
    .mapa .bar{position:sticky;top:0;z-index:3;background:#080e20;color:white}
    .mapa .bar .book,.mapa .controls{display:flex;justify-content:space-between;gap:20px;align-items:center;min-height:70px}
    .mapa .bar img{width:128px;display:block}
    .mapa .bar a,.mapa .bar button{color:#eef3ff;background:transparent;font:inherit;border:0;text-decoration:none;cursor:pointer;padding:4px 0}
    .mapa .controls{font-size:16px;margin-left:auto}
    .mapa .controls select{min-width:0;max-width:min(34vw,460px);background:#101b38;font:inherit;color:white;border:1px solid #576486;padding:6px 8px}
    .mapa .opening{padding:48px 0 55px}
    .mapa .opening .kicker,.mapa .meta,.mapa .beat,.mapa .heading{color:var(--brand);font:15px/1.45 var(--mono);letter-spacing:-.025em}
    .mapa .opening h1{margin:18px 0;font-size:clamp(50px,7.5vw,122px);font-family:var(--display);letter-spacing:-.05em;line-height:1.02}
    .mapa .opening p{max-width:812px;margin:16px 0 36px;font-size:clamp(21px,2.25vw,31px);letter-spacing:-.036em;line-height:1.21}
    .mapa .schedule{display:grid;grid-template-columns:repeat(5,1fr);gap:24px}
    .mapa .schedule a{border-top:2px solid var(--brand);padding-top:12px;color:#0c1125;text-decoration:none;line-height:1.45}
    .mapa .schedule b{display:block;font-size:23px;letter-spacing:-.048em;margin:8px 0 3px}
    .mapa article{scroll-margin:72px;display:grid;grid-template-columns:44% 1fr;gap:clamp(28px,5vw,80px);align-items:start;padding:45px 0 68px;border-top:1px solid #b4bdcf}
    .mapa .left{position:sticky;top:100px}
    .mapa .left>h2{font-size:clamp(30px,3.15vw,56px);letter-spacing:-.06em;line-height:1.04;margin:12px 0 18px}
    .mapa .personName{display:block;font-size:20px;letter-spacing:-.025em;font-weight:700;margin-bottom:16px}
    .mapa .preview{position:relative;display:block;width:100%;aspect-ratio:16/9;overflow:hidden;background:#080e20}
    .mapa .preview .slides{position:absolute;inset:0 auto auto 0;width:1600px;height:900px;transform-origin:0 0;pointer-events:none}
    .mapa .preview section{position:relative;display:block}
    .mapa .preview .fragment{visibility:visible!important;opacity:1!important;transition:none!important}
    .mapa .preview .ink{opacity:1}
    .mapa .visual{color:#334263;font-size:17px;margin:17px 0 11px}
    .mapa .open-slide,.mapa .sources-link{font-weight:700;color:var(--brand);text-underline-offset:.2em}
    .mapa .heading{margin:0 0 8px;text-transform:uppercase;letter-spacing:.06em}
    .mapa .words{max-width:70ch}
    .mapa .words p{margin:0 0 24px}
    .mapa .words .cue{font-size:17px;color:#3c4866;margin-bottom:23px;padding-bottom:20px;border-bottom:1px solid #cad1df}
    .mapa .beat{display:block;margin-bottom:6px}
    .mapa .words .pass{font-size:21px;letter-spacing:-.03em;font-weight:700;line-height:1.32}
    .mapa .words details{border-top:1px solid #cad1df;padding:14px 0 0;font-size:17px}
    .mapa summary{cursor:pointer;color:var(--brand);font-weight:700;margin-bottom:14px}
    .mapa .ref{margin:26px 0 80px}
    @media (max-width:950px){
      .mapa .bar img{display:none}.mapa .controls{width:100%;gap:12px;min-height:58px}
      .mapa .controls select{max-width:53vw;flex:1}.mapa .bar .book{min-height:58px}
      .mapa .schedule{grid-template-columns:1fr 1fr;gap:20px}
      .mapa article{display:block;padding:30px 0}.mapa .left{position:relative;top:0;margin-bottom:30px}
      .mapa .words{max-width:none}.mapa .meta{font-size:14px}
    }
    @media (max-width:560px){.mapa .controls{font-size:14px}.mapa .controls select{max-width:48vw;font-size:15px}.mapa .schedule b{font-size:19px}.mapa .schedule{font-size:15px}.mapa .opening{padding:34px 0}}
    @media print{
      @page{size:A4 portrait;margin:14mm 16mm 14mm}
      html.mapa,html.mapa body{width:auto!important;height:auto!important;background:white!important;font:10.5pt/1.32 var(--body)}
      .mapa .book{padding:0}.mapa .opening{padding:14mm 0}.mapa .opening h1{font-size:50pt}
      .mapa .bar,.mapa .preview,.mapa .open-slide,.mapa .ref,.mapa summary,.mapa details:not([open]){display:none!important}
      .mapa .schedule{grid-template-columns:1fr 1fr}
      .mapa article{display:block;break-before:page;padding:4mm 0 0}
      .mapa .left{position:static;margin:0 0 2mm}
      .mapa .left>h2{font-size:20pt}.mapa .personName{font-size:11pt;margin-bottom:2mm}
      .mapa .words{max-width:none}
      .mapa .words p{break-inside:avoid;margin:0 0 2.5mm}
      .mapa .words .cue,.mapa .visual,.mapa .words details{font-size:10pt}
      .mapa .words .cue{margin-bottom:3mm;padding-bottom:2mm}
      .mapa .beat,.mapa .heading,.mapa .meta{font-size:9pt}
      .mapa .words .pass{font-size:12pt}
      .mapa summary{break-after:avoid}
    }`;
  document.head.append(css);
  const schedule=[[0,5,'Glaucia Lemos','O erro semântico'],[5,10,'Glaucia Lemos','Da loja ao contrato'],[10,19,'Pedro Mello','Engenharia do agente'],[19,25,'Alexandre Nascimento','Arquitetura e adoção'],[25,26,'Os três','Perguntas']];
  if(!ensaio){
    for(const [first,last,speaker] of schedule){
      for(let i=first;i<last;i++)notes[i].speaker=speaker;
    }
    css.textContent+=`
      .mapa article{display:block;max-width:960px;margin:auto}
      .mapa .left{position:static}
      .mapa .open-slide{display:inline-block;margin-top:16px}
      @media print{.mapa .preview{display:block}.mapa article{break-inside:avoid}}
    `;
  }
  const entries=schedule.map(([first,last,speaker,topic])=>
    '<a href="#slide-'+notes[first].id+'"><span class="meta">'+asClock(notes[first].start)+'–'+asClock(notes[last-1].start+notes[last-1].seconds)+'</span><b>'+topic+'</b>'+speaker+'</a>').join('');
  const url=new URL(location.href);
  url.searchParams.delete('mapa');url.hash='';
  const logo=slides[0].querySelector('.brand').src;
  document.body.innerHTML='<header class="bar"><div class="book"><img alt="Qwantyco" src="'+esc(logo)+'"><div class="controls"><select aria-label="Ir para um slide"><option value="">Ir para um slide</option></select><button type="button">Imprimir</button><a href="'+esc(url.href)+'">Palco</a></div></div></header>'+
    '<main class="book"><div class="opening"><span class="kicker">TECH LEADS CLUB &nbsp; / &nbsp; 17 DEZ 2026</span><h1>Além do Prompt</h1><p>Como Ontologias, Contexto e Processos Transformam LLMs em IA Corporativa</p>'+
    '<h2 class="heading">Mapa da palestra &nbsp; · &nbsp; '+slides.length+' slides &nbsp; · &nbsp; 35 min de fala + 10 min de perguntas</h2><nav class="schedule">'+entries+'</nav></div></main>';
  const book=document.querySelector('main.book'), picker=document.querySelector('.controls select');
  slides.forEach((s,i)=>{
    const n=notes[i], article=document.createElement('article');
    article.id='slide-'+n.id;
    const link=esc(url.href+'#/'+n.id);
    picker.add(new Option(pad(i+1)+' · '+n.title,article.id));
    article.innerHTML='<div class="left"><div class="meta">'+pad(i+1)+' / '+slides.length+' &nbsp; · &nbsp; '+asClock(n.start)+'–'+asClock(n.start+n.seconds)+' &nbsp; · &nbsp; '+esc(n.time)+'</div>'+
      '<h2>'+esc(n.title)+'</h2><span class="personName">'+esc(n.speaker)+'</span>'+
      '<div class="preview reveal" inert aria-hidden="true"><div class="slides"></div></div>'+
      (ensaio?'<p class="visual">'+esc(n.visual)+'</p>':'')+'<a class="open-slide" href="'+link+'" target="_blank" rel="noopener">Abrir slide '+pad(i+1)+'</a></div>'+
      (ensaio?'<div class="words"><h3 class="heading">Condução</h3><p class="cue">'+esc(n.cue)+'</p><h3 class="heading">'+(n.id==='perguntas'?'Perguntas e respostas sugeridas':'Fala sugerida')+'</h3>'+
      n.body.map(formatParagraph).join('')+'<h3 class="heading">'+(n.id==='perguntas'?'Fechamento':'Transição')+'</h3><p class="pass">'+esc(n.next)+'</p>'+
      '<details><summary>Apoio técnico e alternativas</summary>'+n.support.map(formatParagraph).join('')+'</details></div>':'');
    s.querySelectorAll('.notes,.tag').forEach(el=>el.remove());
    s.querySelectorAll('.fragment').forEach(el=>el.classList.add('visible'));
    s.querySelectorAll('.walk span').forEach(line=>line.className='');
    s.dataset.step=String(new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size);
    article.querySelector('.preview .slides').append(s);
    book.append(article);
  });
  const resize=()=>document.querySelectorAll('.preview').forEach(el=>{
    el.firstElementChild.style.transform='scale('+el.getBoundingClientRect().width/1600+')';
  });
  resize();
  window.addEventListener('resize',resize);
  const show=()=>{
    const target=document.getElementById(location.hash.slice(1));
    if(target && target.matches('article')){picker.value=target.id;target.scrollIntoView()}
  };
  picker.addEventListener('change',()=>{if(picker.value){location.hash=picker.value;show()}});
  document.querySelector('.bar button').onclick=()=>window.print();
  window.addEventListener('hashchange',show);
  document.fonts.ready.then(show);
  book.insertAdjacentHTML('beforeend','<div class="ref"><a class="sources-link" href="https://github.com/glaucia86/alem-do-prompt/blob/main/GUIA.md">Exercícios e referências</a></div>');
}
