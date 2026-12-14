import {createServer} from 'node:http';
import {readFile,realpath} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const contentTypes = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.ttf':'font/ttf','.svg':'image/svg+xml'};
const port = Number(process.env.PORT || 4173);
const server = createServer(async (req,res)=>{
  try {
    if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405);return res.end()}
    const url = new URL(req.url,'http://localhost');
    const rel = url.pathname==='/'?'index.html':decodeURIComponent(url.pathname).slice(1);
    if(!/^(?:index\.html|exemplos\/compensacao\.js|(?:assets|js|styles|vendor)\/[a-zA-Z0-9_./-]+)$/.test(rel)||rel.includes('..'))throw Error();
    const file = await realpath(path.join(root,rel));
    const type = contentTypes[path.extname(file)];
    if(!type||!file.startsWith(root+path.sep))throw Error();
    const bytes = await readFile(file);
    res.writeHead(200,{'content-type':type,'cache-control':'no-store'});
    res.end(req.method==='GET'?bytes:undefined);
  } catch {res.writeHead(404);res.end('Arquivo não encontrado.')}
});
server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port));
