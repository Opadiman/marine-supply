import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp4':'video/mp4','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'};
const server=http.createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=path.resolve(root,'.'+pathname);
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
  if((await stat(file)).isDirectory())file=path.join(file,'index.html');
  const data=await readFile(file); const mime=types[path.extname(file)]||'application/octet-stream';
  const range=req.headers.range;
  if(range&&mime==='video/mp4'){
   const m=/bytes=(\d+)-(\d*)/.exec(range); if(!m){res.writeHead(416);return res.end();}
   const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),data.length-1):data.length-1;
   if(start>end||start>=data.length){res.writeHead(416,{'Content-Range':`bytes */${data.length}`});return res.end();}
   res.writeHead(206,{'Content-Type':mime,'Content-Range':`bytes ${start}-${end}/${data.length}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});return res.end(data.subarray(start,end+1));
  }
  res.writeHead(200,{'Content-Type':mime,'Content-Length':data.length,'X-Content-Type-Options':'nosniff'});res.end(data);
 }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end('<h1>Страница не найдена</h1><a href="/">На главную</a>');}
});
server.listen(4375,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4375'));
