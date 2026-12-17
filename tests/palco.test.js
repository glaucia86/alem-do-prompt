const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');

const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const slides = [...html.matchAll(/<section id="([^"]+)" data-seconds="(\d+)"[^>]*>([\s\S]*?)<\/section>/g)]
  .map(([,id,duration,content]) => ({id, seconds:Number(duration), content}));

test('Cada fase tem uma abertura e o fechamento começa aos 35min40s', () => {
  assert.equal(slides.length, 31);
  assert.equal(new Set(slides.map(s => s.id)).size, slides.length);
  let clock = 0;
  const starts = new Map();
  for(const s of slides){
    starts.set(s.id, clock);
    clock += s.seconds;
  }
  for(const [id,time,name] of [['conceito',30,'Glaucia Lemos'],['abordagem',880,'Pedro Mello'],['conclusao',1600,'Alexandre Nascimento']]){
    assert.equal(starts.get(id), time);
    const {content} = slides.find(s => s.id === id);
    assert.ok(content.includes(name) && content.includes('data-photo='));
  }
  assert.equal(starts.get('modelo'), 35*60+40);
  assert.equal(clock, 40*60+40);
});

test('Os diagramas vetoriais têm descrição, sem depender de imagens rasterizadas', () => {
  for (const id of ['ontologia','grafo','camadas','loop','estados','repeticao','virtual']) {
    const {content} = slides.find(s => s.id === id);
    assert.match(content, /<svg [^>]*viewBox="[^"]+"[^>]*role="img"[^>]*aria-label="[^"]+"/, id);
    assert.doesNotMatch(content, /\.png/);
  }
  const {content} = slides.find(s=>s.id==='repeticao');
  const steps = [...content.matchAll(/data-fragment-index="(\d+)"/g)].map(m=>Number(m[1]));
  assert.deepEqual([...new Set(steps)], [0,1,2,3]);
});

test('Os morphs mantêm a referência visual entre telas vizinhas', () => {
  for (const [first, next, key] of [
    ['inicio','conceito','orbit'],['chamada','busca','phone'],
    ['olivia','diagnostico','olivia-nome'],['diagnostico','contato','olivia-nome'],
    ['contato','obrigado','qr-contato'],['ontologia','grafo','contract'],['ontologia','grafo','branch'],['camadas','abordagem','agent-hub'],
    ['abordagem','loop','agent-hub'],['api','contrato','order-key'],
    ['estados','repeticao','wallet']
  ]) {
    const i=slides.findIndex(s=>s.id===first);
    assert.equal(slides[i+1].id,next);
    const groups=[i,i+1].map(n=>{
      assert.ok(slides[n].content.includes('data-id="'+key+'"'));
      const attrs = new RegExp('<section id="'+slides[n].id+'"[^>]+>').exec(html)[0];
      assert.match(attrs,/ data-auto-animate /);
      return attrs.match(/data-auto-animate-id="([^"]+)"/)[1];
    });
    assert.equal(groups[0],groups[1]);
  }
  for (const id of ['chamada','loop']) {
    const {content}=slides.find(s=>s.id===id);
    const ranges=content.match(/data-line-numbers="([^"]+)"/)[1].split('|');
    const steps=new Set([...content.matchAll(/data-fragment-index="(\d+)"/g)].map(m=>m[1]));
    assert.equal(ranges.length,steps.size+1);
  }
});

test('O HTML dos slides fica sem texto de ensaio ou notas embutidas do Reveal', () => {
  assert.doesNotMatch(html, /<script[^>]+(?:id=["']roteiro["']|type=["']application\/json["'])|<aside[^>]*notes|data-notes\s*=|"(?:cue|support|sync|body)"\s*:/i);
  const {existsSync} = require('node:fs');
  for(const file of ['ROTEIRO-ENSAIO.md','roteiro.json','roteiro-local.json']){
    assert.equal(existsSync(join(root,file)),false,file);
  }
});

test('O mapa usa a duração dos próprios slides e mantém os três apresentadores',()=>{
  const speakers=['Glaucia Lemos','Pedro Mello','Alexandre Nascimento'];
  const times=[[0,11],[11,20],[20,31]].map(([start,end])=>
    slides.slice(start,end).reduce((t,s)=>t+s.seconds,0));
  assert.deepEqual(times,[14*60+40,12*60,14*60]);
  for (const id of ['referencias','obrigado']) {
    const {content}=slides.find(slide=>slide.id===id);
    for (const name of speakers) assert.ok(content.includes(name));
    assert.equal([...content.matchAll(/data-photo="/g)].length,3);
  }
});

const publicNotes = require('../js/falas.js');
test('A página carrega o roteiro aprovado antes do leitor de palco', () => {
  const src = html.indexOf('<script src="js/falas.js');
  assert.ok(src >= 0 && src < html.indexOf('<script src="js/palco.js'));
  assert.deepEqual(publicNotes.slice(26).map(s=>s.id),['modelo','olivia','diagnostico','contato','obrigado']);
  assert.equal(publicNotes.at(-1).body.length,1);
  assert.match(publicNotes.at(-1).next,/obrigado, Tech Leads Club/);
  assert.equal(publicNotes.at(-1).questions.length,22);
  assert.doesNotMatch(html,/Exercício final|10 min de exercício/i);
  assert.ok(publicNotes.slice(0,11).every(n=>n.speaker==='Glaucia Lemos'));
  assert.ok(publicNotes.slice(11,20).every(n=>n.speaker==='Pedro Mello'));
  assert.ok(publicNotes.slice(20,31).every(n=>n.speaker==='Alexandre Nascimento'));
});
function checkTimings(notes) {
  assert.deepEqual(notes.map(n=>n.id), slides.map(s=>s.id));
  let start=0;
  for(const [i,s] of slides.entries()){
    const n=notes[i];
    assert.equal(n.seconds,s.seconds,s.id);
    assert.equal(n.start,start,s.id);
    assert.ok(n.body.length && n.support.length,s.id);
    for(const part of [n.visual,n.cue,n.speaker,n.next,n.time,...n.body,...n.support]){
      assert.ok(typeof part==='string' && part.trim().length,s.id);
    }
    for(const p of n.body){
      const m=/^\[(\d\d):(\d\d)/.exec(p);
      if(m){
        const t=Number(m[1])*60+Number(m[2]);
        assert.ok(t>=start && t<start+s.seconds,s.id);
      }
    }
    start+=s.seconds;
    const fragments=new Set([...s.content.matchAll(/data-fragment-index="(\d+)"/g)].map(m=>m[1]));
    const scenarios=[...s.content.matchAll(/data-(?:preset|result)="/g)].length;
    if(!fragments.size && !scenarios)continue;
    assert.equal(n.sync.length,scenarios||fragments.size+1,s.id);
    assert.ok(n.sync.every(k=>Number.isInteger(k)&&k>=0&&k<n.body.length),s.id);
  }
}
test('As falas públicas acompanham todos os slides, tempos e avanços',()=>checkTimings(publicNotes));
if (process.env.NOTAS_LOCAIS) test('As notas locais acompanham os slides', () =>
  checkTimings(JSON.parse(readFileSync(process.env.NOTAS_LOCAIS,'utf8'))));

test('As três aberturas mantêm a identidade azul e o retrato de cada pessoa', () => {
  const openings = [...html.matchAll(/<section id="([^"]+)"[^>]*data-tone="chapter"[^>]*>/g)];
  assert.deepEqual(openings.map(m => m[1]), ['conceito','abordagem','conclusao']);
  for(const [,id] of openings) {
    const {content} = slides.find(s => s.id === id);
    assert.match(content, /class="lens"/);
    assert.match(content, /class="portrait"/);
  }
});

test('O fone mantém o mesmo PNG com canal alfa nas quatro aparições', () => {
  const path = 'assets/images/foneprata.png';
  const png = readFileSync(join(root, path));
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.equal(png[25], 6, 'RGBA');
  assert.deepEqual(slides.filter(s => s.content.includes(path)).map(s => s.id),
    ['chamada', 'busca', 'exemplo-sql', 'revisao']);
});

test('O experimento fecha o slide 5 e a compra fictícia ilustra o resultado no 6',()=>{
  const [study,example]=slides.slice(4,6), [report,demo]=publicNotes.slice(4,6);
  assert.equal(study.id,'agente');
  assert.equal(example.id,'exemplo-sql');
  assert.match(study.content,/11<\/div>[\s\S]+Sem SQL de exemplo[\s\S]+Com SQL de exemplo[\s\S]+Syed Humair/);
  assert.doesNotMatch(example.content,/class="face experiment/);
  assert.match(example.content,/Exemplo fictício/);
  assert.match(example.content,/R\$ 120[\s\S]+WHERE produto = 'cabo'[\s\S]+R\$ 20[\s\S]+WHERE produto = 'fone'[\s\S]+R\$ 100/);
  assert.deepEqual(report.sync,[0,1,2,3,4,5]);
  assert.deepEqual(demo.sync,[0,1,2,3]);
  assert.match(demo.body[0],/experimento|estudo|teste/i);
  assert.match(demo.body[3],/in-context learning/);
  for (const n of [report,demo]) {
    assert.equal(n.actions.length,n.sync.length);
    n.actions.forEach((a,k)=>{
      const spoken=a.slide?n.next:n.body[n.sync[k]];
      assert.ok(spoken.endsWith(a.after),a.after);
    });
  }
  for (const action of demo.actions) {
    assert.ok(Number.isInteger(action.pause) && action.pause>0);
    assert.equal(action.key,'→');
  }
  for (const [i,entry] of publicNotes.slice(0,-1).entries()) {
    assert.equal(entry.actions.at(-1).slide,i+2,entry.id);
  }
});

test('No caso Ipê, cada pista tem sua fala e o contrato aparece por último',()=>{
  const slide=slides[6], note=publicNotes[6];
  assert.equal(slide.id,'cliente');
  assert.deepEqual(note.sync,[0,1,2,3,4]);
  assert.deepEqual([...slide.content.matchAll(/data-fragment-index="(\d+)"/g)].map(m=>Number(m[1])),[0,1,2,3]);
  assert.match(slide.content,/CRM[\s\S]+ERP[\s\S]+Suporte[\s\S]+data-fragment-index="3"[\s\S]+O que diz o contrato\?/);
  assert.match(slide.content,/mais de 10 dias, a filial coberta pelo contrato tem direito à multa\./);
  assert.match(slide.content,/Ela pode abrir mão desse valor assinando um termo\./);
  assert.match(note.body[1],/Qual cliente\?[\s\S]+CRM[\s\S]+Grupo Ipê/);
  assert.match(note.body[2],/ERP[\s\S]+Filial Sul/);
  assert.match(note.body[3],/Luísa[\s\S]+contrato/);
  assert.match(note.body[4],/cobre a Filial Sul\?[\s\S]+abrindo mão da multa\?/);
  assert.match(note.next,/ontologia de contexto/i);
  assert.equal(note.actions.length,note.sync.length);
  note.actions.forEach((a,i)=>assert.ok((a.slide?note.next:note.body[note.sync[i]]).endsWith(a.after),a.after));
});

test('Cada tecla acompanha as últimas palavras da etapa falada', () => {
  for(const [i,n] of publicNotes.entries()){
    const steps=n.sync||[0];
    assert.equal(n.actions.length,steps.length,n.id);
    n.actions.forEach((a,k)=>{
      const end=k===steps.length-1;
      const spoken=end?n.next:n.body[steps[k+1]-1];
      assert.ok(a.after && spoken.endsWith(a.after),n.id+' · '+a.after);
      if(end && i<publicNotes.length-1)assert.equal(a.slide,i+2);
      if(!end)assert.equal(a.key,['simulacao','resposta'].includes(n.id)?'D':'→');
    });
  }
});

test('O roteiro publicado permite leitura como JSON e tem versão atualizada no HTML',()=>{
  const {createHash}=require('node:crypto');
  const script=readFileSync(join(root,'js/falas.js'),'utf8');
  const json=/const falasDoPalco\s*=\s*(\[[\s\S]*\])\s*;/.exec(script);
  assert.ok(json);
  assert.deepEqual(JSON.parse(json[1]),publicNotes);
  for(const file of ['js/falas.js','js/palco.js']){
    const hash=createHash('sha256').update(readFileSync(join(root,file))).digest('hex').slice(0,10);
    assert.ok(html.includes(file+'?v='+hash),file);
  }
});
