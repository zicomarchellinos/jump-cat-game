import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.json':'application/json','.md':'text/markdown'};
const root=new URL('.',import.meta.url).pathname;
createServer(async(req,res)=>{
  try{
    let p=decodeURIComponent(new URL(req.url,'http://x').pathname);
    if(p==='/')p='/index.html';
    const file=join(root,normalize(p).replace(/^(\.\.[/\\])+/,''));
    const data=await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(data);
  }catch{res.writeHead(404);res.end('Not found');}
}).listen(process.env.PORT||5178,()=>console.log('Jump Cat http://127.0.0.1:'+(process.env.PORT||5178)));
