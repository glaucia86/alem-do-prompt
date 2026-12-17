/* Controles de palco. Funciona no arquivo local e em um servidor HTTP. */
(() => {
  'use strict';
  const $ = (q, el=document) => el.querySelector(q);
  const $$ = (q, el=document) => Array.from(el.querySelectorAll(q));
  const slides = $$('.slides > section');
  const pad = n => String(n).padStart(2,'0');
  const esc = str => String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const team=[
    {name:'Glaucia Lemos',role:'Software Engineer e AI Solutions Engineer',initials:'GL',photo:'assets/images/glaucia.jpg'},
    {name:'Pedro Mello',role:'Gerente de Desenvolvimento',initials:'PM',photo:'assets/images/pedro.webp',crop:'headshot'},
    {name:'Alexandre Nascimento',role:'CTO',initials:'AN',photo:'assets/images/alexandre.jpg',crop:'close'}
  ];
  // As notas da cópia de ensaio e as importadas têm prioridade no leitor.
  function checkNotes(json){
    if(Array.isArray(json)&&json.length!==slides.length)throw new RangeError('Este arquivo tem '+json.length+' notas. Use o roteiro de '+slides.length+' slides desta edição.');
    if(!Array.isArray(json)||json.some((n,i)=>n.id!==slides[i].id||!Array.isArray(n.body)||!n.body.length||
      !Array.isArray(n.support??[])||![n.time,n.cue,n.next,...n.body,...(n.support??[])].every(t=>typeof t==='string')||
      (n.sync&&(!Array.isArray(n.sync)||n.sync.some(k=>!Number.isInteger(k)||k<0||k>=n.body.length)))))throw Error();
    return json;
  }
  const asClock = seconds => pad(Math.floor(seconds/60))+':'+pad(seconds%60);
  let notes;
  try{
    const local=$('#roteiro');
    notes=local ? checkNotes(JSON.parse(local.textContent)) : [];
  }catch(error){
    // Um erro no roteiro não deve interromper a projeção.
    console.error(error);
    notes=[];
  }
  // Capítulos renomeados continuam acessíveis pelos links de edições anteriores.
  const aliases={perguntas:'obrigado',assessment:'diagnostico',caso:'chamada',comparacao:'grafo',tripla:'ontologia',inferencia:'ontologia',
    contexto:'semantica',escopo:'semantica',validacao:'simulacao',processo:'loop',rastro:'testes'};
  const incoming=aliases[location.hash.slice(2)];
  if(typeof incoming==='string')history.replaceState(null,'','#/'+incoming);
  const hasHTTP = /^https?:$/.test(location.protocol);
  const isReceiver = /[?&]receiver/.test(location.search);
  let panel=null, started=0, elapsed=0, ticker, banner, flash, preset=0;
  let scale=25, noteKey='', activeBeat=-1, scheduled={};
  // As quatro variações do slide são independentes. Só a decisão é calculada.
  const resultadoEntrega={AUTORIZADA:'Crédito autorizado', DISPENSADA:'Multa dispensada', NEGAR:'Crédito negado', REPETIDO:'Não repetir'};
  $$('#testes .verdict').forEach((el,teste)=>{
    const status=Compensacao.compararEntrega(teste);
    el.dataset.state=status;
    el.textContent=resultadoEntrega[status] || 'Revisar';
  });
  const etched = new Set(['inicio','conceito','chamada','busca','agente','exemplo-sql','abordagem',
    'conclusao','qwantyco','revisao','obrigado']);
  slides.forEach((s,i)=>{
    for(const decoration of [etched.has(s.id) && 'etch',s.dataset.entry && 'wash',s.id==='obrigado' && 'ripple']){
      if(!decoration)continue;
      const layer=document.createElement('div');
      layer.className=decoration;
      layer.setAttribute('aria-hidden','true');
      s.prepend(layer);
    }
    if(i>0 && !s.classList.contains('phase')){
      const tag=document.createElement('button'); tag.className='tag';
      tag.type='button';
      tag.style.setProperty('--progress',(100*(i+1)/slides.length)+'%');
      if(s.id==='testes')tag.dataset.id='review-dial';
      tag.title='M · Índice de capítulos';
      tag.tabIndex=0;
      tag.setAttribute('aria-label','Slide '+(i+1)+' de '+slides.length+'. Abrir capítulos');
      tag.onclick=toggleIndex;
      tag.textContent=pad(i+1);s.append(tag);
    }
  });
  $$('tbody').forEach(group=>Array.from(group.children).forEach((item,j)=>
    item.style.setProperty('--i',j)));
  function loadNotes() {
    slides.forEach((s,i)=>{
      $('.notes',s)?.remove();
      const n=notes[i];
      if(!n)return;
      const aside=document.createElement('aside'); aside.className='notes';
      const lines=[n.cue,...n.body,n.next,...(n.support||[])];
      aside.innerHTML='<b>'+esc(n?.time||'')+' &nbsp; '+esc(s.dataset.title)+'</b>'+lines.map(t=>'<p>'+esc(t)+'</p>').join('');
      s.append(aside);
    });
  }
  loadNotes();
  function message(str){
    const el=$('#notice'); el.textContent=str;el.hidden=false;
    clearTimeout(flash);flash=setTimeout(()=>el.hidden=true,3400);
  }
  function positionLine(animate=false) {
    const scene=$('.interactive.present');
    if(!scene)return;
    const active=$('button[aria-pressed=true]',scene);
    if(!active||!active.offsetWidth)return;
    const indicator=$('.indicator',scene);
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
      DESTINO:['Bloquear','Bruno atendeu. Ana comprou.'],
      PROSSEGUIR:['Prosseguir','Ana é a compradora do 42.'],
      REVISAR:['Revisar','Falta identificar quem comprou.'],
      REPETIDO:['Encerrar','A carteira já registrou esse crédito.']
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
  let returnIndex=0;
  function showReturn(index){
    returnIndex=index;
    const {resultado,acao,mensagem}=Caso.proximoPasso(index);
    $$('[data-result]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
    $('#toolResult').textContent=JSON.stringify(resultado);
    $('#toolResult').dataset.flag=resultado.rota;
    $('#actionLabel').textContent=acao;
    $('#answerText').textContent='“'+mensagem+'”';
    positionLine(true);
    if($('#resposta').classList.contains('present')){
      play($('#answerText'),[{opacity:.22,translate:'0 15px'},{opacity:1,translate:'0 0'}],340);
    }
    refresh();
  }
  $$('[data-result]').forEach((btn,i)=>btn.addEventListener('click',()=>{showReturn(i);btn.blur()}));
  function cycleDemo(){
    if(Reveal.getCurrentSlide().id==='resposta')showReturn((returnIndex+1)%Caso.retornos.length);
    else swap((preset+1)%Caso.cenarios.length);
  }
  // A mesma etapa do Reveal conduz o SVG, o trecho de código e a fala.
  // Uma camada de texto por programa, inclusive no mapa e na impressão.
  const programs = new Map();
  for (const block of $$('.walk[data-line-numbers]')) {
    const lines=block.textContent.split('\n');
    const spans=lines.map(line=>{
      const span=document.createElement('span');
      span.textContent=line;
      return span;
    });
    block.replaceChildren(...spans);
    const steps=block.dataset.lineNumbers.split('|').map(step=>step.split(',').map(range=>{
      const [first,last=first]=range.split('-').map(Number);
      return index=>index>=first && index<=last;
    }));
    const slide=block.closest('section');
    const focus=(index)=>{
      spans.forEach((span,n)=>{
        const active=steps[index]?.some(matches=>matches(n+1));
        span.className=active?'focusline':'muteline';
        if (slide.id==='loop') {
          const pending=steps.slice(index+1).some(group=>group.some(matches=>matches(n+1)));
          span.classList.toggle('pending',pending);
        }
      });
    };
    programs.set(slide,focus);
    focus(0);
  }
  function progress(slide) {
    return new Set($$('.fragment.visible',slide).map(el=>el.dataset.fragmentIndex)).size;
  }
  function showPolicy(step) {
    const slide=$('#estados');
    const index=step ?? progress(slide);
    const status=Compensacao.testarEntrega(index);
    const next={
      REVISAR:'Confirmar assinatura.',
      DISPENSADA:'Dispensa válida para esta entrega.',
      AUTORIZADA:'Falta a confirmação da carteira.',
      REPETIDO:'A carteira já confirmou o crédito.'
    };
    const route=$('#routeE12',slide);
    if(route.textContent===status)return;
    route.dataset.state=status;
    route.textContent=status;
    $('#explainE12',slide).textContent=next[status];
    if(!reduced && step===undefined && slide.classList.contains('present'))
      route.parentElement.animate([{opacity:.15,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
  }

  function showTest(step) {
    const s=$('#revisao');
    const index=step ?? progress(s);
    const {destino}=Caso.testarVinculo(index);
    const result=$('#testCredit',s);
    const name=destino ? destino[0].toUpperCase()+destino.slice(1) : 'Revisar';
    if(result.textContent===name)return;
    result.textContent=name;
    if(!reduced && step===undefined && s.classList.contains('present'))
      result.animate([{opacity:.1,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'});
  }

  function switchVoice(id) {
    clearTimeout(banner);
    const p=team[id], box=$('#speaker');
    box.hidden=true;
    if(!p)return;
    const photo=p.photo?'<img alt="" src="'+esc(p.photo)+'" class="'+esc(p.crop||'')+'">':esc(p.initials);
    box.innerHTML='<div class="portrait">'+photo+'</div><div class="person"><strong>'+esc(p.name)+'</strong><span>'+esc(p.role)+' na Qwantyco</span></div>';
    void box.offsetWidth;box.hidden=false;
    banner=setTimeout(()=>box.hidden=true,4400);
  }
  const plan = slides.map((slide,i) => {
    const start = slides.slice(0,i).reduce((t,el)=>t+Number(el.dataset.seconds),0);
    return {start, end:start+Number(slide.dataset.seconds)};
  });
  const indexPanel=$('#capitulos');
  const chapters=[
    ['inicio','Abertura'],
    ['conceito','01 · Conceito e a chamada de reembolso'],
    ['agente','Receita por cidade e o teste com 11 modelos'],
    ['exemplo-sql','Quanto vendemos só em fones?'],
    ['cliente','O atraso da Filial Sul'],
    ['ontologia','Ontologia, grafo e contexto'],
    ['camadas','As quatro responsabilidades'],
    ['abordagem','02 · Abordagem e ciclo do agente'],
    ['simulacao','Simulação e contrato da ferramenta'],
    ['estados','Estado, autorização e idempotência'],
    ['resposta','Resposta do agente'],
    ['testes','Quatro testes da multa'],
    ['conclusao','03 · Conclusão e estratégia'],
    ['virtual','Grafos virtuais e MCP'],
    ['qwantyco','O custo de um atraso'],
    ['referencias','Aprovação de qual commit?'],
    ['revisao','O teste do pedido 42'],
    ['modelo','Modelo, busca e regra de negócio'],
    ['olivia','O que é a Olív-IA?'],
    ['diagnostico','Contas a pagar com a Olív-IA'],
    ['contato','Contato com a Qwantyco'],
    ['obrigado','Agradecimento']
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
  let fullSlide=false;
  function fitReader(doc){
    const root=doc.querySelector('#body');
    if(!root||!root.querySelector('#story'))return;
    const tail=root.querySelector('.pass:not([hidden])')||Array.from(root.querySelectorAll('#story>p:not([hidden])')).at(-1);
    if(!tail)return;
    const pos=()=>tail.getBoundingClientRect().bottom-root.getBoundingClientRect().bottom+root.scrollTop+8;
    const normal=doc.documentElement.clientWidth>=750?25:21;
    let size=normal;
    root.style.fontSize=size+'px';
    if(!fullSlide && root.querySelectorAll('#story>p:not([hidden])').length<10){
      while(pos()>0&&size>20)root.style.fontSize=(--size)+'px';
    }
    root.style.fontSize=Math.max(18,size+scale-25)+'px';
    const marker=doc.querySelector('#readMore');
    marker.hidden=pos()-root.scrollTop<2;
    root.onscroll=()=>{marker.hidden=pos()-root.scrollTop<2};
  }
  // A marca fica junto às palavras que precedem o efeito, mesmo no modo de leitura integral.
  function markActions(doc,n){
    if(!Array.isArray(n?.actions))return;
    const story=doc.querySelector('#story'), order=n.sync||[0];

    n.actions.forEach((a,k)=>{
      if(!a||a.end)return;
      const next=order[k+1];
      const host=a.slide?doc.querySelector('.pass'):story.children[next-1];
      if(!host)return;
      const marker=doc.createElement('span');
      const label=a.slide?'SLIDE '+pad(a.slide):a.key==='D'?'TROCAR CENÁRIO':'AVANÇAR';
      marker.className='action-mark'+(a.slide?' change-slide':'');
      const pause=a.pause?'PAUSA DE '+a.pause+' s  ':'';
      marker.textContent=(pause||'│ ')+(a.key==='D'?'D':'→')+'  '+label;
      marker.title=a.effect;
      host.append(' ',marker);
    });
  }
  function syncCue(doc,n,step,changed) {
    const d=q=>doc.querySelector(q);
    const order=n?.sync||[0];
    const act=n?.actions?.[step];
    const guided=!!act&&order.length>1;
    const expanded=fullSlide||!guided;
    const isDemo=act?.key==='D';
    const story=d('#story');
    const start=order[step]??0, stop=order[step+1]??Infinity;
    const line=story.children[start];
    const atEnd=step===order.length-1;
    d('#full').hidden=!guided;
    d('#full').textContent=fullSlide?'Por etapas':'Fala completa';
    d('#full').setAttribute('aria-pressed',String(fullSlide));
    const main=d('#body');
    main.dataset.view=expanded?'all':'stage';
    const update=changed||start!==activeBeat;
    if(update){
      Array.from(story.children).forEach((p,j)=>{
        p.hidden=!expanded&&(j<start||j>=stop);
        p.classList.toggle('current',j===start && n?.sync?.length>0);
        p.classList.toggle('lastLine',!!act && !atEnd && j===stop-1);
      });
      d('.cue').hidden=!!step&&!expanded;
      if(d('.pass'))d('.pass').hidden=!expanded&&!atEnd;
      const help=d('.support');
      if(help){help.open=false;help.hidden=!expanded&&!atEnd}
      if(d('#questions'))d('#questions').open=false;
      d('#faq').hidden=!d('#questions');
      d('#faq').textContent='Perguntas extras';
      main.scrollTop=0;
      if(expanded&&start>0&&line)main.scrollTop=Math.max(0,line.getBoundingClientRect().top-main.getBoundingClientRect().top-15);
      activeBeat=start;
    }
    const bar=d('#command');
    bar.hidden=!act;
    d('#legacy').hidden=!!act;
    d('#open').hidden=!!act?.end;
    if(!act){d('#readMore').hidden=true;return}
    bar.dataset.kind=act.end?'end':act.slide?'slide':isDemo?'demo':'effect';
    d('#whenLabel').textContent=act.end?'ENCERRAMENTO':act.pause
      ?'DEPOIS DE DIZER, PAUSE '+act.pause+' s':'DEPOIS DE DIZER';
    d('#when').textContent=act.after;
    d('#press').textContent=act.key;
    d('#what').textContent=act.effect;
    d('#how').textContent=act.slide?'AVANCE PARA O SLIDE '+pad(act.slide):'PRESSIONE '+act.key+'  ·  '+
      (isDemo?'CENÁRIO '+(step+2)+' DE '+order.length:'EFEITO '+(step+1)+' DE '+(order.length-1));
    d('#open').setAttribute('aria-label',(isDemo?'Pressione D':'Pressione a seta direita')+' para '+act.effect);
    if(update)fitReader(doc);
  }
  function refresh(force=false){
    const activeSlide=Reveal.getCurrentSlide?.();
    if (activeSlide) {
      const stage=progress(activeSlide);
      activeSlide.dataset.step=stage;
      programs.get(activeSlide)?.(stage);
    }
    if($('#revisao').classList.contains('present'))showTest();
    if($('#estados').classList.contains('present'))showPolicy();
    if(!panel || panel.closed || !panel.document.querySelector('#body') || !Reveal.isReady())return;
    const doc=panel.document, i=Reveal.getIndices().h, s=slides[i], n=notes[i];
    const d=q=>$(q,doc);
    const shown=progress(s);
    const demo=s.id==='simulacao'||s.id==='resposta';
    const step=s.id==='simulacao'?preset:s.id==='resposta'?returnIndex:shown;
    const length=n?.sync?.length??0;
    d('#position').textContent=pad(i+1)+' / '+slides.length+(length>1?'   ·   '+(demo?'Cenário ':'Parte ')+(step+1)+'/'+length:'');
    d('#mode').textContent=n?(n.speaker||'Roteiro de palco')+'  ·  '+notes.length+' notas':'Painel de apresentação';
    d('#map').disabled=s.classList.contains('phase');
    d('#title').textContent=s.id==='agente'&&step>=3?'Experimento com onze modelos':s.dataset.title;
    const slot=plan[i];
    d('#duration').textContent=asClock(slot.start)+'–'+asClock(slot.end);
    clock();
    d('#next').textContent=slides[i+1]?.dataset.title||'Fim da apresentação';
    d('#demo').hidden=!demo||!!n?.actions;
    d('#demo').textContent='D · Trocar cenário';
    d('#map').value=scheduled[s.id]??'';
    d('#jump').value=String(i);
    const changed=force||noteKey!==s.id;
    if(changed){
      noteKey=s.id;
      const lead=n?esc(n.cue):'As falas não carregaram. Atualize os slides ou carregue um arquivo em Configurar.';
      const after=notes[i+1];
      const passLabel=!after?'Encerramento':after.speaker && after.speaker!==n?.speaker
        ?'Passagem para '+after.speaker:'Transição';
      const backup=n?.support?.length?'<details class="support"><summary>Apoio para o ensaio</summary>'+n.support.map(formatParagraph).join('')+'</details>':'';
      const extra=Array.isArray(n?.questions)?'<details id="questions"><summary>Perguntas extras para consulta</summary>'+n.questions.map(t=>{
        const m=/^\[([^\]]+)\]\s*(.*)$/.exec(String(t));
        return m?'<details><summary>'+esc(m[1])+'</summary><p>'+esc(m[2])+'</p></details>':'';
      }).join('')+'</details>':'';
      d('#body').innerHTML='<div class="cue">'+lead+'</div><div id="story">'+(n?.body||[s.dataset.title]).map(formatParagraph).join('')+'</div>'+
        (n?'<div class="pass"><strong class="beat">'+esc(passLabel)+'</strong>'+esc(n.next)+'</div>':'')+backup+extra;
      markActions(doc,n);
      d('#body').scrollTop=0;
      activeBeat=-1;
    }
    syncCue(doc,n,step,changed);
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
      Reveal.slide(slides.indexOf(s),0,steps.every(el=>el.classList.contains('visible'))?-1:Math.max(...steps.map(el=>Number(el.dataset.fragmentIndex))));
      refresh();
    };
    else if(k==='d'&&['simulacao','resposta'].includes(s?.id))action=cycleDemo;
    else if(k==='arrowdown'&&inPanel)action=()=>moveNotes(1);
    else if(k==='arrowup'&&inPanel)action=()=>moveNotes(-1);
    else if(k==='arrowright'||k==='pagedown'||k===' ')action=()=>Reveal.next();
    else if(k==='arrowleft'||k==='pageup')action=()=>Reveal.prev();
    else if(k==='home')action=()=>Reveal.slide(0);
    else if(k==='end')action=()=>Reveal.slide(slides.length-1);
    if(action){event.preventDefault();event.stopImmediatePropagation();if(!event.repeat||k.startsWith('arrow'))action()}
  }
  // Atualize apenas as falas públicas. Uma importação local sempre tem prioridade.
  const publicScript=$('script[src^="js/falas.js"]');
  let personalNotes=!!$('#roteiro');
  let pendingNotes;
  async function updateReader(doc){
    const status=$('#notesStatus',doc), button=$('#updateNotes',doc);
    button.hidden=personalNotes||!hasHTTP||!publicScript;
    if(button.hidden){
      status.textContent=personalNotes?'Notas pessoais':'Roteiro local';
      return;
    }
    pendingNotes?.abort();
    const request=pendingNotes=new AbortController();
    const limit=setTimeout(()=>request.abort(),8000);
    const current=()=>pendingNotes===request && !personalNotes && panel && !panel.closed && panel.document===doc;
    button.disabled=true;
    status.textContent='Conferindo roteiro…';
    try{
      const url=new URL(publicScript.src);
      url.searchParams.set('v',String(Date.now()));
      const response=await fetch(url,{cache:'no-store',signal:request.signal});
      if(!response.ok)throw Error();
      // O mesmo arquivo funciona offline. Leia só o array JSON, sem executar o script recebido.
      const source=await response.text();
      if(!current())return;
      const match=/const falasDoPalco\s*=\s*(\[[\s\S]*\])\s*;/.exec(source);
      const fresh=checkNotes(JSON.parse(match?.[1]||''));
      const compatible=fresh.every((n,i)=>{
        const old=notes[i];
        return n.seconds===plan[i].end-plan[i].start && Array.isArray(n.actions) &&
          n.actions.length===(n.sync?.length||1) &&
          n.actions.every((a,k)=>a && typeof a.after==='string' && typeof a.effect==='string' &&
            (!old || a.key===old.actions?.[k]?.key)) &&
          (!old || n.actions.length===old.actions.length) &&
          (n.questions===undefined||Array.isArray(n.questions));
      });
      if(!compatible)throw new RangeError();
      const changed=JSON.stringify(fresh)!==JSON.stringify(notes);
      if(changed){
        notes=fresh;
        refresh(true);
        $('#save',doc).disabled=false;
      }
      status.textContent=(changed?'Roteiro atualizado':'Roteiro em dia')+' · '+new Date().toLocaleTimeString('pt-BR');
    }catch(err){
      if(current())status.textContent=err instanceof RangeError?'Os slides mudaram. Reabra a apresentação.':'Falha ao conferir. Roteiro mantido.';
    }finally{
      clearTimeout(limit);
      if(current())button.disabled=false;
    }
  }
  function openReader(){
    if(panel&&!panel.closed){panel.focus();updateReader(panel.document);return}
    panel=window.open('','_blank','width=1120,height=880,scrollbars=yes,resizable=yes');
    if(!panel){message('Permita janelas pop-up e pressione S outra vez.');return}
    // Ative o texto público só no leitor. O mapa e a tela projetada ficam sem as falas.
    if(!notes.length && typeof falasDoPalco!=='undefined'){
      try{notes=checkNotes(falasDoPalco)}
      catch(error){console.error(error)}
    }
    fullSlide=false;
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
    .support{margin-top:1.45em;font-size:.89em;color:#d7e4ff;border-top:1px solid #303b52}
    .support h2{font-size:1.05em;color:#a5caff}
    #open,#demo{background:#1c43ec;color:white;border-color:#5878fd}
    dialog{max-width:min(820px,92%);max-height:90vh;background:#10192c;color:#edf3ff;border:1px solid #3d5581;padding:24px;border-radius:12px}
    dialog::backdrop{background:#010313bb}dialog p,dialog h3{margin:14px 0;line-height:1.38}dialog select{max-width:94%}#jump{max-width:min(370px,60vw)}
    .photo{display:flex;justify-content:space-between;align-items:center;padding:8px 0;gap:10px}.photo input{max-width:50%}
    .upload input{max-width:190px}small{color:#a4b3d2}#msg{color:#99c9ff;margin:8px 0}
    @media(max-height:580px){header,footer{padding:6px 12px}#mode{display:none}button,select{font-size:14px;padding:5px}#title{margin:4px 0 0;font-size:23px}}
    [hidden]{display:none!important}
    header{padding:11px clamp(14px,3vw,32px) 13px}#position,#duration{font-size:16px}
    #body .beat{margin-top:.9em}#story p:first-child .beat,#story p.current .beat{margin-top:0}
    main{padding:18px clamp(18px,4vw,50px) 26px;line-height:1.39}
    #story p{margin-bottom:.86em}.cue{font-size:.76em;line-height:1.32;color:#aec5ed;font-weight:500}
    .support,#questions{padding:12px 0;font-size:.8em}#questions details{margin:12px 0}
    details p{margin:12px 0 20px}
    #story .current{padding:0;background:none;border:0}
    #body[data-view=all] .current{padding:10px 16px;border-left:4px solid #76aeff;background:#121f3b}
    #story p.lastLine{margin-bottom:0}
    footer{padding:0;border-top:none}
    #command{display:grid;grid-template-columns:minmax(0,1fr) minmax(270px,44%);align-items:stretch;border-top:1px solid #475570;background:#17253f;color:#fff}
    #say,#open{padding:13px clamp(15px,2.3vw,32px);font-size:clamp(17px,2vw,23px);line-height:1.25;letter-spacing:-.02em}
    #say{display:grid;align-content:center}
    #whenLabel,#how{display:block;font-size:13px;letter-spacing:.08em;font-weight:700;margin-bottom:4px}
    #whenLabel{color:#acccff}
    #open{display:flex;color:#fff;border:0;border-radius:0;text-align:left;align-items:center;gap:16px;background:#2246d1;font-weight:600;min-height:94px}
    #command[data-kind=effect] #open,#command[data-kind=demo] #open{background:#ffcc4c;color:#1c1607}
    #command[data-kind=effect] #whenLabel,#command[data-kind=demo] #whenLabel{color:#ffda77}
    #press{align-items:center;justify-content:center;display:flex;flex-shrink:0;min-width:60px;height:55px;background:#0b1633;color:#fff;border:2px solid #f0f5ff;border-radius:8px;font:bold 36px/1 system-ui,sans-serif}
    #command[data-kind=end]{grid-template-columns:1fr}
    #open[hidden]{display:none}#open:hover{filter:brightness(1.075)}#open:focus-visible{outline-offset:-4px}
    #team{padding:8px clamp(12px,2vw,30px)}#team button{padding:6px 10px;font-size:15px}
    @media(max-width:800px){header .bar{gap:5px}#duration{display:none}#press{font-size:29px;min-width:41px;height:43px}#open{gap:9px}#whenLabel,#how{font-size:11px}}
    @media(max-height:680px){header{padding:6px 14px}#title{margin-top:4px;font-size:27px}#say,#open{padding:9px 16px;font-size:17px;min-height:69px}#press{min-width:49px;height:46px}#team{padding-block:4px}}
    @media(max-width:610px){#command{grid-template-columns:1fr}#say,#open{padding:8px 14px;font-size:17px;min-height:0}#how,#whenLabel{font-size:11px}#press{font-size:29px;min-width:42px;height:40px}#mode{display:none}#title{font-size:22px}#position{font-size:14px}#chrono{font-size:18px}#team{gap:4px;padding:5px 9px}#team button,header button{font-size:13px;padding:5px 7px}#body{font-size:20px}#team .spacer{display:none}}

    .labels{display:flex;align-items:center;justify-content:space-between;gap:6px}
    #readMore{display:inline-block;padding:2px 8px 3px;border:1px solid #adcbff;color:white;font-size:14px;line-height:1.1;background:#19396b;border-radius:4px;white-space:nowrap}
    #readMore[hidden]{display:none}
    .action-mark{display:inline-block;vertical-align:.07em;margin-left:.18em;padding:.15em .48em .19em .18em;white-space:nowrap;background:#ffce50;color:#141823;border-radius:.26em;font:750 .78em/1.25 system-ui,sans-serif;letter-spacing:.012em}
    .action-mark.change-slide{background:#b4d1ff;color:#081b42}
    #body[data-view=stage] #story p.lastLine {margin-bottom:.55em}
    #story p .beat{font-size:.76em}
    #story .hand-off {margin-block:1em;color:#c0d6ff;padding-left:.75em;border-left:3px solid #8eb3ff}

    #story .beat{margin:.8em 0 .2em}
    #story p{margin:0 0 .72em}
    @media(max-width:800px){#readMore{font-size:12px;padding:2px 4px}}
    @media(max-width:610px){#how{font-size:11px}#readMore{font-size:12px}}
    </style>
    <body><header><div class="bar"><span id="mode"></span><span id="position"></span><span id="duration"></span><div class="spacer"></div><span id="chrono">00:00</span>
    <button id="toggle">Iniciar</button><button id="reset">Zerar</button><button id="less">A−</button><button id="more">A+</button></div>
    <div class="bar"><h1 id="title"></h1><span class="spacer"></span><small id="notesStatus" role="status"></small><button id="updateNotes" hidden>Atualizar roteiro</button></div></header>
    <main id="body"></main>
    <footer>
      <div id="command" aria-live="polite" aria-atomic="true" hidden>
        <div id="say"><div class="labels"><strong id="whenLabel"></strong><strong id="readMore" hidden>↓ Continue lendo</strong></div><span id="when"></span></div>
        <button id="open" type="button"><kbd id="press"></kbd><span><strong id="how"></strong><span id="what"></span></span></button>
      </div>
      <div class="bar" id="team"><button id="back">Anterior</button><button id="full" hidden>Fala completa</button><button id="faq" hidden>Perguntas extras</button><button id="demo" hidden></button>
      <span id="legacy" hidden>A seguir <strong id="next"></strong> <button id="forward">Avançar</button></span><span class="spacer"></span></div></footer>
    <dialog id="setup"><div class="bar"><strong>Preparação local</strong><span class="spacer"></span><button id="close">Fechar</button></div>
    <h3>Troca de voz</h3>
    <p>Na janela da apresentação ou aqui, use 1, 2 ou 3 para exibir uma vinheta. A tecla 0 oculta a vinheta. A troca manual continua disponível em qualquer tela.</p>
    <div class="bar"><select id="jump" aria-label="Ir ao slide"></select><select id="map" aria-label="Vinheta ao entrar no slide"><option value="">Sem vinheta automática</option></select></div>
    <h3>Retratos</h3><div id="photos"></div>
    <small>As fotos e a ordem das entradas ficam só nesta sessão. Carregue imagens quadradas para obter o melhor enquadramento.</small>
    <h3>Roteiro</h3><p>Para substituir as falas nesta sessão, carregue suas notas em JSON. Ao atualizar os slides, o navegador volta à versão original.</p><div class="bar"><button id="save">Salvar roteiro em JSON</button><label class="upload">Carregar <input type="file" id="read" accept=".json"></label></div>
    <div id="msg"></div><p>← e → mudam o slide. ↑ e ↓ rolam a fala. M abre o índice na tela dos slides. R mostra ou reinicia o diagrama. Nas demonstrações, D troca o cenário. Clique no botão colorido ou use a tecla indicada depois de dizer a frase. A seta para a direita sai da demonstração. Fala completa exibe as outras etapas do slide. O intervalo no topo indica o tempo previsto na sessão. O cronômetro fica âmbar ao atingir o fim do intervalo. Compartilhe somente a janela dos slides.</p>
    </dialog></body></html>`);
    doc.close();
    const d=q=>$(q,doc), bind=(q,fn)=>d(q).onclick=()=>{fn();d(q).blur()};
    const setSize=delta=>{scale=Math.max(18,Math.min(46,scale+delta));fitReader(doc)};
    panel.addEventListener('resize',()=>fitReader(doc));
    setSize(0);
    bind('#less',()=>setSize(-2));bind('#more',()=>setSize(2));
    bind('#toggle',()=>updateTimer('switch'));bind('#reset',()=>updateTimer('reset'));
    bind('#back',()=>Reveal.prev());
    bind('#forward',()=>Reveal.next());
    bind('#open',()=>d('#command').dataset.kind==='demo'?cycleDemo():Reveal.next());
    bind('#full',()=>{fullSlide=!fullSlide;activeBeat=-1;refresh()});
    let savedScroll=0;
    bind('#faq',()=>{
      const faq=d('#questions'), root=d('#body');
      if(!faq)return;
      if(faq.open){faq.open=false;root.scrollTop=savedScroll;d('#faq').textContent='Perguntas extras'}
      else{savedScroll=root.scrollTop;faq.open=true;root.scrollTop+=faq.getBoundingClientRect().top-root.getBoundingClientRect().top-15;d('#faq').textContent='Voltar à conversa'}
    });
    bind('#demo',cycleDemo);
    bind('#updateNotes',()=>updateReader(doc));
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
        reader.onload=()=>{p.photo=reader.result;p.crop='';
          $$('[data-photo="'+i+'"]').forEach(portrait=>{
            const img=document.createElement('img');
            img.alt='';img.src=p.photo;portrait.replaceChildren(img);
          });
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
        notes=checkNotes(JSON.parse(await e.target.files[0].text()));
        personalNotes=true;
        pendingNotes?.abort();
        updateReader(doc);
        loadNotes();refresh(true);
        d('#msg').textContent='Notas carregadas para esta sessão.';
        d('#save').disabled=false;
      }catch(err){
        d('#msg').textContent=err instanceof RangeError?err.message:'Use o roteiro JSON com uma fala por slide na ordem desta edição.';
        if(!d('#setup').open)d('#setup').showModal();
      }finally{e.target.value=''}
    };
    panel.addEventListener('keydown',e=>{if(!d('#setup').open)key(e)},true);
    d('#toggle').textContent=started?'Pausar':'Iniciar';clock();clearInterval(ticker);ticker=setInterval(clock,500);
    refresh(true);
    updateReader(doc);
  }
  swap(0,false);showReturn(0);
  if(!isReceiver && new URLSearchParams(location.search).get('mapa')==='1' && typeof mostrarMapa==='function'){
    showTest(3);showPolicy(3);
    mostrarMapa({slides,notes,plan,asClock,pad,esc,formatParagraph});
    return;
  }
  if(!isReceiver)window.addEventListener('keydown',key,true);
  // Uma passagem de voz acompanha a própria navegação, sem temporizador de slide.
  // Os morphs de objetos continuam a cargo do Reveal.
  const movements = new Set();
  // O tempo da abertura nunca governa a navegação. Um novo avanço a interrompe.
  let stopIntro=null, generation=0;
  function finishIntro(){
    generation++;
    stopIntro?.();
    stopIntro=null;
    $('#olivia').classList.remove('intro-pending');
  }
  function openOlivia(scene,previous){
    if(scene.id!=='olivia' || (previous && previous.id!=='modelo') || !window.OliviaScene?.play
      || reduced || isReceiver || Reveal.isOverview() || progress(scene)>0)return;
    const img=$('.brand-story img',scene);
    if(!img)return;
    const key=++generation;
    const begin=()=>{
      if(key!==generation)return;
      scene.classList.remove('intro-pending');
      if(reduced || Reveal.isOverview() || Reveal.getCurrentSlide()!==scene || progress(scene)>0)return;
      stopIntro=window.OliviaScene.play(scene,previous)||null;
      if(stopIntro){
        const appear=[{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}];
        play($('.brand-story>div',scene),appear,300,1570);
        play($('.olivia-facts',scene),appear,270,1600);
      }
    };
    if(img.complete && img.naturalWidth && document.fonts.status==='loaded')begin();
    else{
      scene.classList.add('intro-pending');
      Promise.all([img.decode(),document.fonts.ready]).then(begin).catch(()=>{
        if(generation===key)finishIntro();
      });
    }
  }
  function settle(){
    finishIntro();
    for (const animation of movements) animation.cancel();
    movements.clear();
  }
  function play(target, frames, duration, delay=0, easing='cubic-bezier(.18,.8,.21,1)'){
    if (!target || reduced || isReceiver || Reveal.isOverview()) return;
    const a=target.animate(frames,{duration,delay,easing,fill:'backwards'});
    movements.add(a);
    a.onfinish=()=>movements.delete(a);
  }
  function frameScene(current,previous){
    settle();
    const bg=getComputedStyle(current).getPropertyValue('--bg').trim();
    document.body.style.setProperty('--matte',bg);
    openOlivia(current,previous);
    if(!previous || reduced || isReceiver || Reveal.isOverview())return;
    const forward=slides.indexOf(current)===slides.indexOf(previous)+1;
    if(forward && current.dataset.entry){
      const final=current.id==='obrigado';
      const origin={conceito:'74% 48%',abordagem:'16% 51%',conclusao:'88% 14%',obrigado:'80% 43%'}[current.id];
      const wash=$('.wash',current);
      // O campo nasce no centro do objeto compartilhado com o slide anterior.
      const from=getComputedStyle(previous).getPropertyValue('--bg').trim();
      const circle=[{clipPath:'circle(0px at '+origin+')'},{clipPath:'circle(1760px at '+origin+')'}];
      const sweep='cubic-bezier(.52,0,.16,1)';
      if(final)play($('.ripple',current),circle,800,0,sweep);
      play(current,[{backgroundColor:from},{backgroundColor:from}],890);
      play(wash,circle,800,final?65:0,sweep);
      play($('.etch',current),[{opacity:0,transform:'scale(.64) rotate(-18deg)'},{opacity:1,transform:'none'}],1080,125);
      play($('h2',current),[{clipPath:'inset(0 0 100% 0)',translate:'0 50px'},{clipPath:'inset(0 0 -12% 0)',translate:'0 0'}],590,current.id==='abordagem'?525:405);
      play($('.question',current),[{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],520,610);
      if(final)$$('.voices>div',current).forEach((el,i)=>
        play(el,[{opacity:0,translate:'-42px 0'},{opacity:1,translate:'0 0'}],510,670+i*105));
      play($('.chapter',current),[{opacity:0,scale:'.68'},{opacity:1,scale:'1'}],490,320);

    }else if(current.id==='exemplo-sql' && forward){
      play($('.headset img',current),[{opacity:0,translate:'68px 16px',rotate:'12deg',scale:'.86'},{opacity:1,translate:'0 0',rotate:'0deg',scale:'1'}],680);
      play($('.cable svg',current),[{opacity:0,translate:'0 28px'},{opacity:1,translate:'0 0'}],480,145);
    }else if(current.id==='chamada' && forward){
      play($('.product img',current),[{opacity:0,translate:'105px 15px',rotate:'15deg',scale:'.88'},{opacity:1,translate:'0 0',rotate:'0deg',scale:'1'}],810,45);
    }
  }
  function traceFragment(event){
    if(Reveal.getCurrentSlide().id==='olivia')settle();
    if(reduced || isReceiver || Reveal.isOverview())return;
    for(const item of event.fragments || [event.fragment]){
      for(const [i,line] of $$('path:is(.wire,.curve,.mark)',item).entries()){
        const length=line.getTotalLength();
        play(line,[{strokeDasharray:length+' '+length,strokeDashoffset:length},{strokeDasharray:length+' '+length,strokeDashoffset:0}],485,i*92);
      }
    }
  }
  // Os identificadores são únicos por slide. Medir em coordenadas da tela
  // evita saltos quando o mesmo elemento muda de contêiner entre diagramas.
  function matchAnchors(from,to) {
    const previous=new Map($$('[data-id]',from).map(el=>[el.dataset.id,el]));
    return $$('[data-id]',to).filter(el=>previous.has(el.dataset.id)).map(el=>{
      const id=el.dataset.id;
      const options={
        measure:node=>node.getBoundingClientRect(),
        styles:['background-color','border-color','border-radius','color']
      };
      if(id==='olivia-nome'){
        options.styles=[];
        options.duration=.74;
        options.easing='cubic-bezier(.54,0,.19,1)';
      }
      if (['agent-hub','review-dial','return','orbit'].includes(id)) options.styles=[];
      // O ID se move antes da assinatura crescer para não cruzar o nome da função.
      if (['order-key','operation','end'].includes(id)) {
        const first=(id!=='operation') === (to.id==='contrato');
        options.duration=first ? .52 : .63;
        options.delay=first ? 0 : .14;
        if (id==='end') {options.duration=.39; options.delay=first ? 0 : .38}
      }
      return {from:previous.get(id),to:el,options};
    });
  }
  Reveal.initialize({
    width:1600,height:900,center:false,margin:0,minScale:.05,maxScale:5,
    controls:false,progress:false,hash:true,history:false,slideNumber:false,
    hashOneBasedIndex:false,respondToHashChanges:true,transition:'fade',
    backgroundTransition:'none',transitionSpeed:'fast',view:'slide',scrollActivationWidth:null,
    autoAnimate:!reduced,autoAnimateMatcher:matchAnchors,
    autoAnimateUnmatched:true,disableLayout:false,overview:true,keyboard:true,touch:true,
    help:true,showNotes:false,plugins:hasHTTP ? [RevealNotes] : []
  }).then(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    motion.addEventListener('change',()=>{reduced=motion.matches;settle();Reveal.configure({autoAnimate:!reduced})});
    frameScene(Reveal.getCurrentSlide());
    Reveal.on('overviewshown',settle);
    Reveal.on('fragmentshown',traceFragment);
    Reveal.on('slidechanged',e=>{
      frameScene(e.currentSlide,e.previousSlide);
      switchVoice(-1);
      const trigger=scheduled[e.currentSlide.id]??'';
      if(trigger!=='' && !e.currentSlide.classList.contains('phase'))switchVoice(Number(trigger));
      if(e.currentSlide.id==='resposta')showReturn(0);
      if(e.currentSlide.id==='simulacao'){swap(0,false);requestAnimationFrame(()=>positionLine())}
      refresh();
    });
    positionLine();
    refresh();
    document.fonts.ready.then(()=>positionLine());
    Reveal.on('resize',()=>positionLine());
    Reveal.on('fragmentshown',()=>refresh());Reveal.on('fragmenthidden',()=>{if(Reveal.getCurrentSlide().id==='olivia')settle();refresh()});
    window.addEventListener('beforeprint',()=>{settle();switchVoice(-1);swap(0,false);showReturn(0);showTest(3);showPolicy(3)});
    window.addEventListener('afterprint',()=>{showTest();showPolicy()});
  });
})();
