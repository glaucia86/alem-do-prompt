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
  let scale=25, noteKey='', activeBeat=-1, scheduled={};
  slides.forEach((s,i)=>{
    if(i>0){
      const tag=document.createElement('button'); tag.className='tag';
      tag.type='button';
      tag.title='M · Índice de capítulos';
      tag.tabIndex=-1;
      tag.setAttribute('aria-label','Slide '+(i+1)+' de '+slides.length+'. Abrir capítulos');
      tag.onclick=toggleIndex;
      tag.innerHTML='<b>'+pad(i+1)+'</b> / '+slides.length;s.append(tag);
    }
    $$('.records,.edge,.orders,.procedure,.factset',s).forEach(g=>Array.from(g.children).forEach((child,j)=>child.style.setProperty('--i',j)));
  });
  // O diagrama troca somente as instâncias, conservando o trajeto das relações.
  const graph=$('#grafo .network');
  const previous=$('#ontologia .object').cloneNode(true);
  previous.classList.add('from-types');
  previous.setAttribute('aria-hidden','true');
  graph.append(previous);
  const motion=$('.edge',graph).cloneNode(true);
  motion.removeAttribute('marker-end');
  motion.setAttribute('class','signal');
  motion.setAttribute('aria-hidden','true');
  $$('path',motion).forEach(p=>p.setAttribute('pathLength','1'));
  graph.append(motion);
  $$('.sentence,.checks,tbody').forEach(group=>Array.from(group.children).forEach((item,j)=>
    item.style.setProperty('--i',group.matches('.sentence')?j%3:j)));
  // Pistas públicas. O roteiro integral é opcional e permanece no computador de quem apresenta.
  const guide={
    inicio:'Uma ferramenta de reembolso recebeu uma chamada válida. Que teste falta para aprovar o PR?',
    conceito:'A loja credita quem comprou. Identifique o papel de cada pessoa antes de olhar a chamada.',
    caso:'Ana comprou o fone. Bruno atendeu o chamado. Quem recebe os R$ 100 segundo a regra desta loja?',
    chamada:'O campo destinatário contém texto. A validação de formato sozinha não verifica a relação com o pedido.',
    busca:'A política e o chamado são relevantes. Pergunte qual registro comprova quem fez a compra.',
    cliente:'Peça um voto antes de mostrar o pedido 43. Bruno pode ser comprador de outro pedido.',
    ontologia:'Leia os verbos. Quem fez o pedido é comprador. Quem atendeu exerceu outro papel.',
    grafo:'Leia os fatos do 42 com os mesmos verbos do modelo. O que mudaria se a venda fosse corrigida?',
    tripla:'Sujeito, predicado e objeto. Trocar o predicado muda a afirmação, mesmo que o pedido seja o mesmo.',
    inferencia:'O RDFS permite inferir que os dois são compradores. Ainda precisamos localizar o pedido.',
    abordagem:'O serviço precisa confrontar a proposta da LLM com dados atuais de fontes autorizadas.',
    escopo:'Uma ontologia de contexto também tem semântica. O modelo descreve a situação. Os dados dizem qual pedido está em jogo e se houve crédito.',
    contexto:'A primeira consulta busca membros de uma classe. A segunda fixa o pedido e a relação exigida pela política.',
    validacao:'O caminho inverso conta os identificadores que apontam para o pedido. Um único valor também pode estar errado.',
    camadas:'Pergunte qual das três linhas comparou o destinatário proposto e o comprador da venda. Só então revele a regra.',
    simulacao:'Use D para alternar os quatro cenários. A simulação é local e não realiza lançamentos.',
    api:'Se o crédito é integral, o serviço pode obter comprador e valor diretamente da venda.',
    testes:'Varie uma condição por vez. Compare o que a LLM sugeriu, o que o serviço decidiu e o que a carteira gravou.',
    conclusao:'Qual garantia você pediria antes de liberar a ferramenta? Comece pela solução mais simples que preserva a regra.',
    escolha:'Uma consulta pode bastar. O custo de um vocabulário compartilhado se justifica quando há integrações com interpretações divergentes.',
    referencias:'Esta equipe exige aprovação do commit publicado. A aprovação de A vale para B? O que precisa ser comparado?',
    qwantyco:'Volte ao PR inicial. Qual vínculo a ação exige? Quem consegue confirmá-lo?',
    perguntas:'Abra a conversa com uma operação real que passaria pela validação de tipos e ainda poderia causar um efeito indevido.'
  };
  function hints(s){
    const steps=$$('.layers img',s);
    if(steps.length)return steps.map((img,i)=>'['+(i?'Avanço '+i:'Abertura')+'] '+img.alt);
    return [guide[s.id]||s.dataset.title];
  }
  function loadNotes() {
    slides.forEach((s,i)=>{
      $('.notes',s)?.remove();
      const n=notes[i];
      const aside=document.createElement('aside'); aside.className='notes';
      const lines=n?[n.cue,...n.body,n.next]:hints(s);
      aside.innerHTML='<b>'+esc(n?.time||'Guia público')+' &nbsp; '+esc(s.dataset.title)+'</b>'+lines.map(t=>'<p>'+esc(t)+'</p>').join('');
      s.append(aside);
    });
  }
  loadNotes();
  function message(str){
    const el=$('#notice'); el.textContent=str;el.hidden=false;
    clearTimeout(flash);flash=setTimeout(()=>el.hidden=true,3400);
  }
  function positionLine(animate=false) {
    const active=$('#simulacao button[aria-pressed=true]');
    if(!active||!active.offsetWidth)return;
    const indicator=$('#simulacao .indicator');
    const x=active.offsetLeft, w=active.offsetWidth;
    const oldX=indicator.offsetLeft, oldW=indicator.offsetWidth;
    indicator.getAnimations().forEach(a=>a.cancel());
    indicator.style.left=x+'px';indicator.style.width=w+'px';
    if(!reduced&&animate&&oldW){
      indicator.animate([{transform:'translateX('+(oldX-x)+'px) scaleX('+(oldW/w)+')'},{transform:'none'}],
        {duration:340,easing:'cubic-bezier(.2,.8,.16,1)'});
    }
  }
  function swap(index,animate=true){
    const values=$$('.demo dd,.demo .outcome h3,.demo .outcome p');
    const old=values.map(t=>t.textContent);
    const {pedido,proposta}=Caso.cenarios[index];
    const rota=Caso.decidir(proposta,pedido,Caso.contexto);
    preset=index;
    const nome=id=>id[0].toUpperCase()+id.slice(1);
    const textos={
      DESTINO:['Bloquear','Bruno atendeu o chamado. Ana fez a compra.'],
      PROSSEGUIR:['Prosseguir','A proposta indica Ana, a compradora do pedido 42.'],
      REVISAR:['Revisar','O registro não identifica quem comprou. Consulte Vendas antes de prosseguir.'],
      REPETIDO:['Encerrar','A carteira já registrou os R$ 100. O serviço evita um segundo crédito.']
    };
    $$('[data-preset]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
    $('#destino').textContent=nome(proposta.destinatario);
    $('#comprador').textContent=pedido.compradores.map(nome).join(', ')||'Ausente';
    $('#anterior').textContent=pedido.creditado?'Sim':'Não';
    $('#route').textContent=textos[rota][0];
    $('#detail').textContent=textos[rota][1];
    $('#route').dataset.state=rota;
    positionLine(animate);
    if(animate&&!reduced)values.forEach((t,i)=>{
      if(old[i]===t.textContent)return;
      t.getAnimations().forEach(a=>a.cancel());
      t.animate([{opacity:.15,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
        {delay:i<3?0:90,duration:320,fill:'backwards',easing:'cubic-bezier(.2,.84,.24,1)'});
    });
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
  const asClock = seconds => pad(Math.floor(seconds/60))+':'+pad(seconds%60);
  const plan = slides.map((slide,i) => {
    const start = slides.slice(0,i).reduce((t,el)=>t+Number(el.dataset.seconds),0);
    return {start, end:start+Number(slide.dataset.seconds)};
  });
  const indexPanel=$('#capitulos');
  const chapters=[
    ['inicio','Abertura'],
    ['conceito','01 · Conceito — o pedido 42 e o RAG'],
    ['ontologia','Ontologia e grafo de conhecimento'],
    ['comparacao','Diagrama · Bruno é comprador de qual pedido?'],
    ['abordagem','02 · Abordagem — contexto e validação'],
    ['processo','Diagrama · Arquitetura do reembolso'],
    ['simulacao','Simulação e contrato da ferramenta'],
    ['repeticao','Diagrama · Sequência e idempotência'],
    ['conclusao','03 · Conclusão — decisões de arquitetura'],
    ['referencias','Aprovação de qual commit?'],
    ['perguntas','Perguntas e referências']
  ].map(([id,label])=>({i:slides.findIndex(s=>s.id===id),label}));
  chapters.forEach(({i,label},order)=>{
    const b=document.createElement('button');
    b.type='button';b.style.setProperty('--i',order);
    b.innerHTML='<span>'+asClock(plan[i].start)+'</span>'+esc(label)+'<b>'+pad(i+1)+'</b>';
    b.onclick=()=>{indexPanel.close();Reveal.slide(i,0,-1)};
    $('nav',indexPanel).append(b);
  });
  function toggleIndex(){
    if(indexPanel.open){indexPanel.close();return}
    if(Reveal.isOverview())Reveal.toggleOverview(false);
    const h=Reveal.getIndices().h;
    $$('nav>button',indexPanel).forEach((b,i)=>{
      b.setAttribute('aria-current',String(h>=chapters[i].i&&h<(chapters[i+1]?.i??slides.length)));
    });
    indexPanel.showModal();
    $('[aria-current=true]',indexPanel).focus({preventScroll:true});
  }
  $('#close-index').onclick=()=>indexPanel.close();
  indexPanel.addEventListener('click',ev=>{if(ev.target===indexPanel)indexPanel.close()});
  indexPanel.addEventListener('close',()=>{if(document.activeElement?.matches('.tag'))document.activeElement.blur()});
  const formatParagraph = text => {
    const m = /^\[([^\]]+)\]\s*(.*)$/.exec(String(text));
    return m ? '<p><strong class="beat">'+esc(m[1])+'</strong>'+esc(m[2])+'</p>' : '<p>'+esc(text)+'</p>';
  };
  function clock(){
    const ms=elapsed+(started?(Date.now()-started):0);
    if(!panel||panel.closed)return;
    const n=$('#chrono',panel.document);
    if(n){
      n.textContent=asClock(Math.floor(ms/1000));
      n.classList.toggle('overtime',ms>=plan[Reveal.getIndices().h].end*1000);
    }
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
    d('#mode').textContent=n?(n.speaker||'Roteiro de palco')+'  ·  '+notes.length+' notas':'Guia público';
    d('#quick').hidden=!!n;
    d('#map').disabled=s.classList.contains('phase');
    d('#title').textContent=s.dataset.title;
    const slot=plan[i];
    d('#duration').textContent=asClock(slot.start)+'–'+asClock(slot.end);
    clock();
    d('#next').textContent=slides[i+1]?.dataset.title||'Fim da apresentação';
    d('#demo').hidden=s.id!=='simulacao';
    d('#demo').textContent='D  '+Caso.cenarios[preset].nome+'  /  '+$('#route').textContent;
    d('#map').value=scheduled[s.id]??'';
    d('#jump').value=String(i);
    if(force||noteKey!==s.id){
      noteKey=s.id;
      const lead=n?esc(n.cue):'Você está no guia público. Para ler a fala completa, abra o HTML de palco ou carregue o roteiro JSON nesta janela. A importação vale até recarregar os slides.';
      const backup=n?.support?.length?'<div class="support"><h2>Para consulta</h2>'+n.support.map(formatParagraph).join('')+'</div>':'';
      d('#body').innerHTML='<div class="cue">'+lead+'</div><div id="story">'+(n?.body||hints(s)).map(formatParagraph).join('')+'</div>'+
        (n?'<div class="pass">'+esc(n.next)+'</div>':'')+backup;
      d('#body').scrollTop=0;
      activeBeat=-1;
    }
    const sync=n?.sync||(s.classList.contains('diagram')?hints(s).map((_,i)=>i):null);
    const beat=sync?.[s.id==='simulacao'?preset:shown];
    if(Number.isInteger(beat)&&beat!==activeBeat){
      const story=d('#story'),line=story.children[beat];
      if(line){
        story.querySelector('.current')?.classList.remove('current');
        line.classList.add('current');
        const root=d('#body');
        root.scrollTop=beat===0?0:root.scrollTop+line.getBoundingClientRect().top-root.getBoundingClientRect().top-25;
        activeBeat=beat;
      }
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
    if(k==='m'&&!event.shiftKey){
      event.preventDefault();event.stopImmediatePropagation();
      if(!event.repeat)toggleIndex();
      return;
    }
    if(indexPanel.open){
      if(k==='escape'){event.preventDefault();indexPanel.close()}
      event.stopImmediatePropagation();return;
    }
    if(e?.tagName==='BUTTON' && [' ','enter'].includes(k))return;
    const inPanel=event.view===panel;
    const s=Reveal.getCurrentSlide();
    let action;
    if(k==='s'&&!event.shiftKey)action=openReader;
    else if(k==='s'&&event.shiftKey)action=()=>{if(hasHTTP)Reveal.getPlugin('notes')?.open();else openReader()};
    else if(['1','2','3'].includes(k))action=()=>switchVoice(Number(k)-1);
    else if(k==='0')action=()=>switchVoice(-1);
    else if(k==='r'&&s?.classList.contains('diagram'))action=()=>{
      const steps=$$('.fragment',s);
      Reveal.slide(slides.indexOf(s),0,steps.every(el=>el.classList.contains('visible'))?-1:steps.length-1);
      refresh();
    };
    else if(k==='d'&&s?.id==='simulacao')action=()=>swap((preset+1)%Caso.cenarios.length);
    else if(k==='arrowdown'&&inPanel)action=()=>moveNotes(1);
    else if(k==='arrowup'&&inPanel)action=()=>moveNotes(-1);
    else if(k==='arrowright'||k==='pagedown'||k===' ')action=()=>Reveal.next();
    else if(k==='arrowleft'||k==='pageup')action=()=>Reveal.prev();
    else if(k==='home')action=()=>Reveal.slide(0);
    else if(k==='end')action=()=>Reveal.slide(slides.length-1);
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
    #chrono.overtime{color:#ffbe69}.beat{display:block;margin:1.25em 0 .28em;color:#a6c8ff;font-size:.82em;font-weight:600;letter-spacing:.005em}
    #title{margin:10px 0 0;font-size:clamp(22px,3.45vw,38px);letter-spacing:-.035em;line-height:1.12}
    main{overflow-y:auto;min-height:0;padding:23px clamp(18px,4vw,54px) 42px;font-size:25px;line-height:1.43;scrollbar-color:#516599 #0e1325}
    p{margin:0 0 .9em}.cue{font-size:.85em;font-weight:bold;color:#a2c6ff;margin:0 0 .85em}.pass{color:#c1d7ff;border-left:3px solid #679fff;padding-left:16px}
    #next{font-size:18px;color:#bdd3ff;flex:1}strong{font-weight:600}#mode{font-size:13px;color:#b1c4e4}
    #story .current{padding:10px 17px 14px;border-left:4px solid #76aeff;background:#121f3b}
    #story .current .beat{margin-top:0}
    #quick{color:white;border-color:#5979ff;background:#2041ac}
    .support{margin-top:1.45em;font-size:.89em;color:#d7e4ff;border-top:1px solid #303b52}
    .support h2{font-size:1.05em;color:#a5caff}
    #open,#demo{background:#1c43ec;color:white;border-color:#5878fd}
    dialog{max-width:min(820px,92%);max-height:90vh;background:#10192c;color:#edf3ff;border:1px solid #3d5581;padding:24px;border-radius:12px}
    dialog::backdrop{background:#010313bb}dialog p,dialog h3{margin:14px 0;line-height:1.38}dialog select{max-width:94%}#jump{max-width:min(370px,60vw)}
    .photo{display:flex;justify-content:space-between;align-items:center;padding:8px 0;gap:10px}.photo input{max-width:50%}
    .upload input{max-width:190px}small{color:#a4b3d2}#msg{color:#99c9ff;margin:8px 0}
    @media(max-height:580px){header,footer{padding:6px 12px}#mode{display:none}button,select{font-size:14px;padding:5px}#title{margin:4px 0 0;font-size:23px}}
    </style>
    <body><header><div class="bar"><span id="mode"></span><span id="position"></span><span id="duration"></span><div class="spacer"></div><span id="chrono">00:00</span>
    <button id="quick" hidden>Carregar roteiro JSON</button><button id="toggle">Iniciar</button><button id="reset">Zerar</button><button id="less">A−</button><button id="more">A+</button></div><h1 id="title"></h1></header>
    <main id="body"></main>
    <footer><div class="bar">A seguir <strong id="next"></strong><button id="demo" hidden></button><button id="back">Anterior</button><button id="open">Avançar</button></div><div class="bar" id="team"></div></footer>
    <dialog id="setup"><div class="bar"><strong>Preparação local</strong><span class="spacer"></span><button id="close">Fechar</button></div>
    <h3>Troca de voz</h3>
    <p>Na janela da apresentação ou aqui, use 1, 2 ou 3 para exibir uma vinheta. A tecla 0 oculta a vinheta. A troca manual continua disponível em qualquer tela.</p>
    <div class="bar"><select id="jump" aria-label="Ir ao slide"></select><select id="map" aria-label="Vinheta ao entrar no slide"><option value="">Sem vinheta automática</option></select></div>
    <h3>Retratos</h3><div id="photos"></div>
    <small>As fotos e a ordem das entradas ficam só nesta sessão. Carregue imagens quadradas para obter o melhor enquadramento.</small>
    <h3>Roteiro</h3><div class="bar"><button id="save">Salvar roteiro em JSON</button><label class="upload">Carregar <input type="file" id="read" accept=".json"></label></div>
    <div id="msg"></div><p>← e → mudam o slide. ↑ e ↓ rolam a fala. M abre o índice na tela dos slides. R mostra ou reinicia o diagrama. D alterna o cenário do reembolso. O intervalo no topo indica o tempo previsto na sessão. O cronômetro fica âmbar ao atingir o fim do intervalo. Compartilhe somente a janela dos slides.</p>
    </dialog></body></html>`);
    doc.close();
    const d=q=>$(q,doc), bind=(q,fn)=>d(q).onclick=()=>{fn();d(q).blur()};
    const setSize=delta=>{scale=Math.max(18,Math.min(46,scale+delta));d('#body').style.fontSize=scale+'px'};
    setSize(0);
    bind('#quick',()=>d('#read').click());
    bind('#less',()=>setSize(-2));bind('#more',()=>setSize(2));
    bind('#toggle',()=>updateTimer('switch'));bind('#reset',()=>updateTimer('reset'));
    bind('#back',()=>Reveal.prev());bind('#open',()=>Reveal.next());
    bind('#demo',()=>swap((preset+1)%Caso.cenarios.length));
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
        reader.onload=()=>{p.photo=reader.result;p.close=false;
          const portrait=$('[data-photo="'+i+'"]');
          if(portrait){
            const img=document.createElement('img');
            img.alt='';img.src=p.photo;portrait.replaceChildren(img);
          }
          d('#msg').textContent='Foto pronta para '+p.name+'.'};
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
        if(Array.isArray(json)&&json.length!==slides.length)throw new RangeError('Este arquivo tem '+json.length+' notas. Use o roteiro de '+slides.length+' slides desta edição.');
        if(!Array.isArray(json)||json.some((n,i)=>n.id!==slides[i].id||!Array.isArray(n.body)||!n.body.length||
          !Array.isArray(n.support??[])||![n.time,n.cue,n.next,...n.body,...(n.support??[])].every(t=>typeof t==='string')||
          (n.sync&&(!Array.isArray(n.sync)||n.sync.some(k=>!Number.isInteger(k)||k<0||k>=n.body.length)))))throw Error();
        notes=json;loadNotes();refresh(true);
        d('#msg').textContent='Roteiro carregado. '+notes.length+' notas disponíveis até recarregar os slides.';
        d('#save').disabled=false;
      }catch(err){
        d('#msg').textContent=err instanceof RangeError?err.message:'Use o roteiro JSON com uma fala por slide na ordem desta edição.';
        if(!d('#setup').open)d('#setup').showModal();
      }finally{e.target.value=''}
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
      const trigger=scheduled[e.currentSlide.id]??(e.currentSlide.id==='referencias' && e.previousSlide?.id==='escolha'?'0':'');
      if(trigger!=='' && !e.currentSlide.classList.contains('phase'))switchVoice(Number(trigger));
      if(e.currentSlide.id==='simulacao'){swap(0,false);requestAnimationFrame(()=>positionLine())}
      refresh();
    });
    if(Reveal.getCurrentSlide().id==='simulacao')positionLine();
    document.fonts.ready.then(()=>positionLine());
    Reveal.on('resize',()=>positionLine());
    Reveal.on('fragmentshown',()=>refresh());Reveal.on('fragmenthidden',()=>refresh());
    window.addEventListener('beforeprint',()=>{switchVoice(-1);swap(0,false)});
  });
})();
