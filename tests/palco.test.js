const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');

const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const slides = [...html.matchAll(/<section id="([^"]+)" data-seconds="(\d+)"[^>]*>([\s\S]*?)<\/section>/g)]
  .map(([,id,duration,content]) => ({id, seconds:Number(duration), content}));

test('Cada fase tem uma abertura e o debate começa aos 45 minutos', () => {
  assert.equal(slides.length, 26);
  assert.equal(new Set(slides.map(s => s.id)).size, slides.length);
  let clock = 0;
  const starts = new Map();
  for(const s of slides){
    starts.set(s.id, clock);
    clock += s.seconds;
  }
  for(const [id,time,name] of [['conceito',55,'Glaucia Lemos'],['abordagem',1110,'Pedro Mello'],['conclusao',2430,'Alexandre Nascimento']]){
    assert.equal(starts.get(id), time);
    const {content} = slides.find(s => s.id === id);
    assert.ok(content.includes(name) && content.includes('data-photo='));
  }
  assert.equal(starts.get('perguntas'), 45*60);
  assert.equal(clock, 60*60);
});

for(const [number,id,count] of [[9,'comparacao',4],[17,'processo',5],[20,'repeticao',5]]){
  test('As etapas de '+id+' têm imagem, texto alternativo e avanço em ordem', () => {
    const slide = slides[number-1];
    assert.equal(slide.id, id);
    const images = [...slide.content.matchAll(/<img([^>]*)src="([^"]+)" alt="([^"]+)"/g)];
    assert.equal(images.length, count);
    for (const [index,[,attrs,src,alt]] of images.entries()){
      assert.ok(alt.trim().length);
      assert.equal(src, 'assets/diagramas/'+id+'/'+index+'.png');
      const png = readFileSync(join(root,src));
      assert.equal(png.subarray(1,4).toString(), 'PNG');
      assert.equal(png.readUInt32BE(16)*9, png.readUInt32BE(20)*16);
      if(index) assert.ok(attrs.includes('data-fragment-index="'+(index-1)+'"'));
      else assert.doesNotMatch(attrs, /fragment/);
    }
  });
}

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
    for(const part of [n.cue,n.speaker,n.next,n.time,...n.body,...n.support]){
      assert.ok(typeof part === 'string' && part.trim().length,n.id);
    }
    start+=n.seconds;
  }
});

test('Cada etapa interativa aponta para um parágrafo do roteiro público', () => {
  const notes=JSON.parse(embedded[1]);
  for(const [i,s] of slides.entries()){
    const fragments=new Set([...s.content.matchAll(/data-fragment-index="(\d+)"/g)].map(m=>m[1]));
    const scenarios=[...s.content.matchAll(/data-preset="/g)].length;
    if(!fragments.size && !scenarios) continue;
    const {sync,body}=notes[i];
    assert.equal(sync.length, scenarios || fragments.size+1,s.id);
    assert.ok(sync.every(k=>Number.isInteger(k) && k>=0 && k<body.length),s.id);
  }
});
