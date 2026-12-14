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
const arg=process.argv[2];
if(arg){
  const notes=JSON.parse(await readFile(resolve(arg),'utf8'));
  const ids=Array.from(html.matchAll(/<section id="([^"]+)"/g),m=>m[1]);
  if(!Array.isArray(notes)||notes.length!==ids.length||notes.some((n,i)=>n.id!==ids[i]||!Array.isArray(n.body)||!n.body.length||!Array.isArray(n.support??[])||![n.time,n.cue,n.next,...n.body,...(n.support??[])].every(t=>typeof t==='string')))
    throw Error('Roteiro incompatível com os slides.');
  const slot=/<script id="roteiro" type="application\/json">[\s\S]*?<\/script>/;
  if(!slot.test(html))throw Error('Roteiro original ausente.');
  html=html.replace(slot,()=>'<script id="roteiro" type="application/json">'+JSON.stringify(notes).replaceAll('<','\\u003c')+'</script>');
}
for(const m of [...html.matchAll(/<link rel="stylesheet"( media="screen")? href="([^"]+)">/g)]) {
  let css=await text(m[2]);
  for(const u of [...css.matchAll(/url\(\.\.\/(assets\/[^)]+)\)/g)])css=css.replaceAll(u[0],'url('+await inline(u[1])+')');
  html=html.replace(m[0],()=>'<style'+(m[1]||'')+'>'+css+'</style>');
}
for(const m of [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]){
  const js=await text(m[1]);html=html.replace(m[0],()=>'<script>\n'+js+'\n</script>');
}
for(const file of new Set([...html.matchAll(/assets\/(?:images\/[a-z]+\.(?:webp|jpg|svg)|diagramas\/[a-z]+\/\d+\.png)/g)].map(m=>m[0])))html=html.replaceAll(file,await inline(file));
const licenses=await Promise.all(['vendor/reveal/LICENSE','assets/fonts/DMMono-OFL.txt','assets/fonts/IBMPlexSans-OFL.txt','assets/fonts/JetBrainsMono-OFL.txt','assets/fonts/SpaceGrotesk-OFL.txt'].map(text));
html=html.replace(/<\/body>\s*<\/html>\s*$/,()=>'<!--\n'+licenses.join('\n').replaceAll('--','- -')+'\n-->\n</body>\n</html>');
const out=resolve(root,'local/Alem-do-Prompt.palco.html');
await mkdir(dirname(out),{recursive:true});
await writeFile(out,html);
console.log('Arquivo para apresentação local:',out);
