// Empacota o HTML em um único arquivo offline. O diretório local não é versionado.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,extname,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
// A versão na URL evita combinar um HTML novo com os arquivos antigos do navegador.
const text = name=>readFile(resolve(root,name.split('?')[0]),'utf8');
const mime = {'.png':'image/png','.woff2':'font/woff2','.ttf':'font/ttf','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml'};
async function inline(file){
  return 'data:'+mime[extname(file)]+';base64,'+(await readFile(resolve(root,file))).toString('base64');
}
let html=await text('index.html');
if(/<script[^>]*id=["']roteiro["']|<aside[^>]*class=["']notes["']/i.test(html))
  throw Error('O HTML público precisa estar sem notas.');
const arg=process.argv[2];
if(arg){
  const notes=JSON.parse(await readFile(resolve(arg),'utf8'));
  const ids=Array.from(html.matchAll(/<section id="([^"]+)"/g),m=>m[1]);
  if(!Array.isArray(notes)||notes.length!==ids.length||notes.some((n,i)=>n.id!==ids[i]||!Array.isArray(n.body)||!n.body.length||!Array.isArray(n.support??[])||![n.time,n.cue,n.next,...n.body,...(n.support??[])].every(t=>typeof t==='string')))
    throw Error('Roteiro incompatível com os slides.');
  const firstScript=html.indexOf('<script src="vendor/reveal/reveal.js">');
  if(firstScript<0)throw Error('Ponto de inclusão das notas ausente.');
  const data=JSON.stringify(notes).replaceAll('<','\\u003c');
  html=html.slice(0,firstScript)+'<script id="roteiro" type="application/json">'+data+'</script>\n'+html.slice(firstScript);
}
for(const m of [...html.matchAll(/<link rel="stylesheet"( media="screen")? href="([^"]+)">/g)]) {
  let css=await text(m[2]);
  for(const u of [...css.matchAll(/url\(\.\.\/(assets\/[^)]+)\)/g)])css=css.replaceAll(u[0],'url('+await inline(u[1])+')');
  html=html.replace(m[0],()=>'<style'+(m[1]||'')+'>'+css+'</style>');
}
for(const m of [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]){
  const js=await text(m[1]);html=html.replace(m[0],()=>'<script>\n'+js+'\n</script>');
}
for(const file of new Set([...html.matchAll(/assets\/(?:images\/[a-z]+\.(?:webp|png|jpg|svg)|diagramas\/[a-z]+\/\d+\.png)/g)].map(m=>m[0])))html=html.replaceAll(file,await inline(file));
const licenses=await Promise.all(['vendor/reveal/LICENSE','assets/fonts/IBMPlexSans-OFL.txt','assets/fonts/JetBrainsMono-OFL.txt','assets/fonts/SpaceGrotesk-OFL.txt'].map(text));
html=html.replace(/<\/body>\s*<\/html>\s*$/,()=>'<!--\n'+licenses.join('\n').replaceAll('--','- -')+'\n-->\n</body>\n</html>');
const out=resolve(root,arg?'local/Alem-do-Prompt.palco.html':'local/Alem-do-Prompt.publico.html');
await mkdir(dirname(out),{recursive:true});
await writeFile(out,html);
console.log('Arquivo para apresentação local:',out);
