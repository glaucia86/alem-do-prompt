const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');

const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const slides = [...html.matchAll(/<section id="([^"]+)" data-seconds="(\d+)"[^>]*>([\s\S]*?)<\/section>/g)]
  .map(([,id,duration,content]) => ({id, seconds:Number(duration), content}));

test('Cada fase tem uma abertura e o debate começa aos 35 minutos', () => {
  assert.equal(slides.length, 26);
  assert.equal(new Set(slides.map(s => s.id)).size, slides.length);
  let clock = 0;
  const starts = new Map();
  for(const s of slides){
    starts.set(s.id, clock);
    clock += s.seconds;
  }
  for(const [id,time,name] of [['conceito',30,'Glaucia Lemos'],['abordagem',840,'Pedro Mello'],['conclusao',1560,'Alexandre Nascimento']]){
    assert.equal(starts.get(id), time);
    const {content} = slides.find(s => s.id === id);
    assert.ok(content.includes(name) && content.includes('data-photo='));
  }
  assert.equal(starts.get('perguntas'), 35*60);
  assert.equal(clock, 45*60);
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
    ['revisao','perguntas','return'],['ontologia','grafo','contract'],['ontologia','grafo','branch'],['camadas','abordagem','agent-hub'],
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

const embedded = html.match(/<script id="roteiro" type="application\/json">([\s\S]*?)<\/script>/);
test('O link público contém todas as falas, na ordem e nos tempos dos slides', () => {
  assert.ok(embedded);
  assert.ok(embedded.index < html.indexOf('<script src="js/palco.js'));
  const notes = JSON.parse(embedded[1]);
  assert.deepEqual(notes.map(n=>n.id), slides.map(s=>s.id));
  let start = 0;
  for(const [i,n] of notes.entries()){
    assert.equal(n.start,start,n.id);
    assert.equal(n.seconds,slides[i].seconds,n.id);
    assert.ok(n.body.length && n.support.length,n.id);
    for(const part of [n.visual,n.cue,n.speaker,n.next,n.time,...n.body,...n.support]){
      assert.ok(typeof part === 'string' && part.trim().length,n.id);
    }
    start+=n.seconds;
  }
});

test('Cada etapa interativa aponta para um parágrafo do roteiro público', () => {
  const notes=JSON.parse(embedded[1]);
  for(const [i,s] of slides.entries()){
    const fragments=new Set([...s.content.matchAll(/data-fragment-index="(\d+)"/g)].map(m=>m[1]));
    const scenarios=[...s.content.matchAll(/data-(?:preset|result)="/g)].length;
    if(!fragments.size && !scenarios) continue;
    const {sync,body}=notes[i];
    assert.equal(sync.length, scenarios || fragments.size+1,s.id);
    assert.ok(sync.every(k=>Number.isInteger(k) && k>=0 && k<body.length),s.id);
  }
});

test('Os nomes e os tempos do mapa acompanham a divisão de palco',()=>{
  const notes=JSON.parse(embedded[1]);
  const speakers=['Glaucia Lemos','Pedro Mello','Alexandre Nascimento'];
  const times=speakers.map(name=>notes.filter(n=>n.speaker===name).reduce((t,n)=>t+n.seconds,0));
  assert.deepEqual(times,[14*60,12*60,9*60]);
  for (const id of ['referencias','perguntas']) {
    const {content}=slides.find(slide=>slide.id===id);
    for (const name of speakers) assert.ok(content.includes(name));
    assert.equal([...content.matchAll(/data-photo="/g)].length,3);
  }
  for(const n of notes) {
    for(const p of n.body){
      const m=/^\[(\d\d):(\d\d)/.exec(p);
      if(m){
        const t=Number(m[1])*60+Number(m[2]);
        assert.ok(t>=n.start && t<n.start+n.seconds,n.id);
      }
    }
  }
});

test('As três aberturas mantêm a identidade azul e o retrato de cada pessoa', () => {
  const openings = [...html.matchAll(/<section id="([^"]+)"[^>]*data-tone="chapter"[^>]*>/g)];
  assert.deepEqual(openings.map(m => m[1]), ['conceito','abordagem','conclusao']);
  for(const [,id] of openings) {
    const {content} = slides.find(s => s.id === id);
    assert.match(content, /class="lens"/);
    assert.match(content, /class="portrait"/);
  }
});

test('O fone mantém o mesmo PNG com canal alfa nas três aparições', () => {
  const path = 'assets/images/foneprata.png';
  const png = readFileSync(join(root, path));
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.equal(png[25], 6, 'RGBA');
  assert.deepEqual(slides.filter(s => s.content.includes(path)).map(s => s.id),
    ['chamada', 'busca', 'revisao']);
});
