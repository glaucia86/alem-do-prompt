/* Controles de palco. Funciona no arquivo local e em um servidor HTTP. */
(() => {
  'use strict';
  const $ = (q, el=document) => el.querySelector(q);
  const $$ = (q, el=document) => Array.from(el.querySelectorAll(q));
  const slides = $$('.slides > section');
  const pad = n => String(n).padStart(2,'0');
  const esc = str => String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const team=[
    {name:'Glaucia Lemos',role:'Software Engineer e AI Solutions Engineer',initials:'GL',photo:'assets/images/glaucia.jpg'},
    {name:'Pedro Mello',role:'Gerente de Desenvolvimento',initials:'PM',photo:''},
    {name:'Alexandre Nascimento',role:'CTO',initials:'AN',photo:'assets/images/alexandre.jpg',close:true}
  ];
  let notes = window.ROTEIRO || [];
  const hasHTTP = /^https?:$/.test(location.protocol);
  const isReceiver = /[?&]receiver/.test(location.search);
  let panel=null, started=0, elapsed=0, ticker, banner, flash, preset=0;
  let scale=25, noteKey='', scheduled={};
  const money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0,minimumFractionDigits:0}).format(n/100);
  const reserves=[40,30,20,null];
  const inventory=$('#inventory');
  for (let i=0;i<100;i++){
    const unit=document.createElement('i');
    unit.style.setProperty('--lag', (i%10)*15+'ms');
    inventory.append(unit);
  }
  slides.forEach((s,i)=>{
    if(i>0){
      const tag=document.createElement('div'); tag.className='tag';
      tag.innerHTML='<b>'+pad(i+1)+'</b> / '+slides.length;s.append(tag);
    }
    $$('.domains,.metrics,.records,.edge',s).forEach(g=>Array.from(g.children).forEach((child,j)=>child.style.setProperty('--i',j)));
  });
  function loadNotes() {
    slides.forEach((s,i)=>{
      $('.notes',s)?.remove();
      const n=notes[i];if(!n)return;
      const aside=document.createElement('aside'); aside.className='notes';
      const lines=[n.cue,...n.body,n.next];
      aside.innerHTML='<b>'+esc(n.time)+' &nbsp; '+esc(s.dataset.title)+'</b>'+lines.map(t=>'<p>'+esc(t)+'</p>').join('');
      s.append(aside);
    });
  }
  loadNotes();
  function message(str){
    const el=$('#notice'); el.textContent=str;el.hidden=false;
    clearTimeout(flash);flash=setTimeout(()=>el.hidden=true,3400);
  }
  function swap(index,animate=true){
    const r=Caso.decidir({reservado:reserves[index]});
    preset=index;
    const ok = r.rota!=='REVALIDAR';
    [...inventory.children].forEach((spot,i)=>spot.className=ok?(i<r.livre?'':'hold'):'unk');
    inventory.setAttribute('aria-label',ok?r.livre+' livres, '+reserves[index]+' reservadas.':'Reserva desconhecida.');
    $$('[data-preset]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
    $('#total').textContent=ok?money(r.custo):'Pendente';
    $('#detail').textContent=!ok?'A reserva não veio na consulta.':r.livre+' livres. '+(r.falta?'Faltam '+r.falta+' peças.':'A demanda está coberta.');
    $('#route').textContent=({REVALIDAR:'Revalidar o saldo.',COORDENACAO:'Encaminhar à coordenação.',GERENCIA:'Encaminhar à gerência.',SEM_COMPRA:'Dispensar a compra.'})[r.rota];
    if(animate&&!reduced) $('.counter').animate([{opacity:.35,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'});
    refresh();
  }
  $$('[data-preset]').forEach((b,i)=>b.addEventListener('click',()=>{swap(i);b.blur()}));
  function switchVoice(id) {
    clearTimeout(banner);
    const p=team[id], box=$('#speaker');
    box.hidden=true;
    if(!p)return;
    const photo=p.photo?'<img alt="" src="'+esc(p.photo)+'" class="'+(p.close?'close':'')+'">':esc(p.initials);
    box.innerHTML='<div class="portrait">'+photo+'</div><div class="person"><strong>'+esc(p.name)+'</strong><span>'+esc(p.role)+' na Qwantyco</span></div>';
    void box.offsetWidth;box.hidden=false;
    banner=setTimeout(()=>box.hidden=true,4400);
  }
  function clock(){
    const ms=elapsed+(started?(Date.now()-started):0);
    if(!panel||panel.closed)return;
    const n=$('#chrono',panel.document);if(n)n.textContent=pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60);
  }
  function updateTimer(op){
    if(op==='reset'){elapsed=0;started=0}
    else if(started){elapsed+=Date.now()-started;started=0}
    else started=Date.now();
    if(panel&&!panel.closed)$('#toggle',panel.document).textContent=started?'Pausar':'Iniciar';
    clock();
  }
  function refresh(force=false){
    if(!panel || panel.closed || !panel.document.querySelector('#body') || !Reveal.isReady())return;
    const doc=panel.document, i=Reveal.getIndices().h, s=slides[i], n=notes[i];
    const d=q=>$(q,doc);
    const shown=new Set($$('.fragment.visible',s).map(el=>el.dataset.fragmentIndex)).size;
    d('#position').textContent=pad(i+1)+' / '+slides.length+(s.querySelector('.fragment')?'    •    '+shown+'/'+new Set($$('.fragment',s).map(el=>el.dataset.fragmentIndex)).size+' destaques':'');
    d('#mode').textContent=n?'Roteiro de palco':'Leitura livre';
    d('#title').textContent=s.dataset.title;
    d('#duration').textContent=n?n.time:'';
    d('#next').textContent=slides[i+1]?.dataset.title||'Fim da apresentação';
    d('#demo').hidden=s.id!=='simulacao';
    d('#demo').textContent='D  '+(reserves[preset]??'Sem dado')+'  ·  '+$('#route').textContent;
    d('#map').value=scheduled[s.id]??'';
    d('#jump').value=String(i);
    if(force||noteKey!==s.id){
      noteKey=s.id;
      d('#body').innerHTML=n?'<div class="cue">'+esc(n.cue)+'</div>'+n.body.map(t=>'<p>'+esc(t)+'</p>').join('')+'<div class="pass">'+esc(n.next)+'</div>':'<p>'+esc(s.dataset.title)+'</p><p>Abra o arquivo de palco que contém o roteiro ou carregue as notas locais em JSON.</p>';
      d('#body').scrollTop=0;
    }
  }
  function moveNotes(dir){
    if(!panel||panel.closed)return;
    const root=$('#body',panel.document);
    root.scrollBy({top:dir*Math.max(90,root.clientHeight*.68),behavior:reduced?'instant':'smooth'});
  }
  function key(event) {
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||isReceiver)return;
    const k=event.key.toLowerCase(),e=event.target;
    if(['INPUT','TEXTAREA','SELECT'].includes(e?.tagName))return;
    if(e?.tagName==='BUTTON' && [' ','enter'].includes(k))return;
    const inPanel=event.view===panel;
    const s=Reveal.getCurrentSlide();
    let action;
    if(k==='s'&&!event.shiftKey)action=openReader;
    else if(k==='s'&&event.shiftKey)action=()=>{if(hasHTTP)Reveal.getPlugin('notes')?.open();else openReader()};
    else if(['1','2','3'].includes(k))action=()=>switchVoice(Number(k)-1);
    else if(k==='0')action=()=>switchVoice(-1);
    else if(k==='d'&&s?.id==='simulacao')action=()=>swap((preset+1)%4);
    else if(k==='arrowdown'&&inPanel)action=()=>moveNotes(1);
    else if(k==='arrowup'&&inPanel)action=()=>moveNotes(-1);
    else if(k==='arrowright'||k==='pagedown'||k===' ')action=()=>Reveal.next();
    else if(k==='arrowleft'||k==='pageup')action=()=>Reveal.prev();
    else if(inPanel&&k==='home')action=()=>Reveal.slide(0);
    else if(inPanel&&k==='end')action=()=>Reveal.slide(slides.length-1);
    if(action){event.preventDefault();event.stopImmediatePropagation();if(!event.repeat||k.startsWith('arrow'))action()}
  }
  function openReader(){
    if(panel&&!panel.closed){panel.focus();refresh(true);return}
    panel=window.open('','_blank','width=1120,height=880,scrollbars=yes,resizable=yes');
    if(!panel){message('Permita janelas pop-up e pressione S outra vez.');return}
    const doc=panel.document;
    doc.open();
    doc.write(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Roteiro de palco • Além do Prompt</title>
    <style>
    *{box-sizing:border-box}body{margin:0;background:#070a14;color:#f1f4ff;font:16px system-ui,sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100dvh}
    header,footer{background:#111726;padding:15px clamp(12px,3vw,34px)}
    header{border-bottom:1px solid #303b52}footer{border-top:1px solid #303b52}
    button,select,summary,.upload{font:inherit;cursor:pointer;color:#e3e9ff;border:1px solid #425176;padding:7px 12px;background:#151f34;border-radius:5px}
    button:hover,summary:hover,.upload:hover{background:#24375c}button:focus-visible,select:focus-visible{outline:2px solid #9fbfff}
    .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.bar+.bar{margin-top:9px}
    .spacer{flex:1}#position,#duration,#chrono{font:18px monospace;color:#aad0ff}#chrono{color:white;font-size:25px}
    #title{margin:10px 0 0;font-size:clamp(22px,3.45vw,38px);letter-spacing:-.035em;line-height:1.12}
    main{overflow-y:auto;min-height:0;padding:23px clamp(18px,4vw,54px) 42px;font-size:25px;line-height:1.43;scrollbar-color:#516599 #0e1325}
    p{margin:0 0 .9em}.cue{font-size:.85em;font-weight:bold;color:#a2c6ff;margin:0 0 .85em}.pass{color:#c1d7ff;border-left:3px solid #679fff;padding-left:16px}
    #next{font-size:18px;color:#bdd3ff;flex:1}strong{font-weight:600}#mode{font-size:13px;color:#b1c4e4}
    #open,#demo{background:#1c43ec;color:white;border-color:#5878fd}
    dialog{max-width:min(820px,92%);max-height:90vh;background:#10192c;color:#edf3ff;border:1px solid #3d5581;padding:24px;border-radius:12px}
    dialog::backdrop{background:#010313bb}dialog p,dialog h3{margin:14px 0;line-height:1.38}dialog select{max-width:94%}#jump{max-width:min(370px,60vw)}
    .photo{display:flex;justify-content:space-between;align-items:center;padding:8px 0;gap:10px}.photo input{max-width:50%}
    .upload input{max-width:190px}small{color:#a4b3d2}#msg{color:#99c9ff;margin:8px 0}
    @media(max-height:580px){header,footer{padding:6px 12px}#mode{display:none}button,select{font-size:14px;padding:5px}#title{margin:4px 0 0;font-size:23px}}
    </style>
    <body><header><div class="bar"><span id="mode"></span><span id="position"></span><span id="duration"></span><div class="spacer"></div><span id="chrono">00:00</span>
    <button id="toggle">Iniciar</button><button id="reset">Zerar</button><button id="less">A−</button><button id="more">A+</button></div><h1 id="title"></h1></header>
    <main id="body"></main>
    <footer><div class="bar">A seguir <strong id="next"></strong><button id="demo" hidden></button><button id="back">Anterior</button><button id="open">Avançar</button></div><div class="bar" id="team"></div></footer>
    <dialog id="setup"><div class="bar"><strong>Preparação local</strong><span class="spacer"></span><button id="close">Fechar</button></div>
    <h3>Troca de voz</h3>
    <p>Na janela da apresentação ou aqui, use 1, 2 ou 3 para exibir uma vinheta. A tecla 0 oculta a vinheta. A troca manual continua disponível em qualquer tela.</p>
    <div class="bar"><select id="jump" aria-label="Ir ao slide"></select><select id="map" aria-label="Vinheta ao entrar no slide"><option value="">Sem vinheta automática</option></select></div>
    <h3>Retratos</h3><div id="photos"></div>
    <small>As fotos e a ordem das entradas ficam só nesta sessão. Carregue imagens quadradas para obter o melhor enquadramento.</small>
    <h3>Roteiro</h3><div class="bar"><button id="save">Salvar roteiro em JSON</button><label class="upload">Carregar <input type="file" id="read" accept=".json"></label></div>
    <div id="msg"></div><p>← e → mudam o slide. ↑ e ↓ rolam a fala. D muda a reserva na simulação. Compartilhe somente a janela dos slides.</p>
    </dialog></body></html>`);
    doc.close();
    const d=q=>$(q,doc), bind=(q,fn)=>d(q).onclick=()=>{fn();d(q).blur()};
    const setSize=delta=>{scale=Math.max(18,Math.min(46,scale+delta));d('#body').style.fontSize=scale+'px'};
    setSize(0);
    bind('#less',()=>setSize(-2));bind('#more',()=>setSize(2));
    bind('#toggle',()=>updateTimer('switch'));bind('#reset',()=>updateTimer('reset'));
    bind('#back',()=>Reveal.prev());bind('#open',()=>Reveal.next());
    bind('#demo',()=>swap((preset+1)%4));
    slides.forEach((s,i)=>d('#jump').add(new panel.Option(pad(i+1)+'  '+s.dataset.title,i)));
    d('#jump').onchange=e=>{Reveal.slide(+e.target.value);refresh(true)};
    d('#map').onchange=e=>{scheduled[Reveal.getCurrentSlide().id]=e.target.value};
    team.forEach((p,i)=>{
      const b=doc.createElement('button');b.textContent=(i+1)+'  '+p.name.split(' ')[0];
      b.onclick=()=>{switchVoice(i);b.blur()}; d('#team').append(b);
      d('#map').add(new panel.Option(p.name,i));
      const label=doc.createElement('label');label.className='photo';label.textContent=p.name;
      const file=doc.createElement('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';
      file.onchange=()=>{
        const photo=file.files[0];if(!photo||!['image/png','image/jpeg','image/webp'].includes(photo.type))return;
        const reader=new FileReader();
        reader.onload=()=>{p.photo=reader.result;p.close=false;d('#msg').textContent='Foto pronta para '+p.name+'.'};
        reader.readAsDataURL(photo);
      };
      label.append(file);d('#photos').append(label);
    });
    const setup=doc.createElement('button');setup.textContent='Configurar';setup.onclick=()=>d('#setup').showModal();d('#team').append(setup);
    bind('#close',()=>{d('#setup').close();setup.blur()});
    d('#save').disabled=!notes.length;
    bind('#save',()=>{
      const url=URL.createObjectURL(new Blob([JSON.stringify(notes,null,2)],{type:'application/json'}));
      const a=doc.createElement('a');a.href=url;a.download='roteiro-local.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
    });
    d('#read').onchange=async e=>{
      if(!e.target.files[0])return;
      try{
        const json=JSON.parse(await e.target.files[0].text());
        if(!Array.isArray(json)||json.length!==slides.length||json.some((n,i)=>n.id!==slides[i].id||!Array.isArray(n.body)||![n.time,n.cue,n.next,...n.body].every(t=>typeof t==='string')))throw Error();
        notes=json;loadNotes();refresh(true);d('#msg').textContent='Roteiro carregado nesta sessão.';d('#save').disabled=false;
      }catch{d('#msg').textContent='O arquivo precisa conter uma fala por slide, na ordem desta edição.'}
    };
    panel.addEventListener('keydown',e=>{if(!d('#setup').open)key(e)},true);
    d('#toggle').textContent=started?'Pausar':'Iniciar';clock();clearInterval(ticker);ticker=setInterval(clock,500);
    refresh(true);
  }
  swap(0,false);
  if(!isReceiver)window.addEventListener('keydown',key,true);
  Reveal.initialize({
    width:1600,height:900,center:false,margin:0,minScale:.05,maxScale:5,
    controls:false,progress:false,hash:true,history:false,slideNumber:false,
    hashOneBasedIndex:false,respondToHashChanges:true,transition: reduced?'none':'fade',
    backgroundTransition:'none',transitionSpeed:'fast',view:'slide',scrollActivationWidth:null,
    autoAnimate:!reduced,disableLayout:false,overview:true,keyboard:true,touch:true,
    help:true,showNotes:false,plugins:hasHTTP ? [RevealNotes] : []
  }).then(()=>{
    Reveal.on('slidechanged',e=>{
      switchVoice(-1);
      const trigger=scheduled[e.currentSlide.id];
      if(trigger!==undefined && trigger!=='')switchVoice(Number(trigger));
      if(e.currentSlide.id==='simulacao')swap(0,false);
      refresh();
    });
    Reveal.on('fragmentshown',()=>refresh());Reveal.on('fragmenthidden',()=>refresh());
    window.addEventListener('beforeprint',()=>{switchVoice(-1);swap(0,false)});
  });
})();
