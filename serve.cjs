// Local preview only. Vercel serves index.html and games/ directly.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname;
http.createServer((req,res)=>{
  let p;try{p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
  const file=path.resolve(root,'.'+(p==='/'?'/index.html':p));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  fs.stat(file,(error,stat)=>{
    if(error||!stat.isFile()){res.writeHead(404).end('Not found');return;}
    const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.json':'application/json'}[path.extname(file)]||'application/octet-stream';
    let start=0,end=stat.size-1;const range=req.headers.range;
    if(range){const match=/^bytes=(\d+)-(\d*)$/.exec(range);if(!match){res.writeHead(416).end();return;}start=Number(match[1]);end=match[2]?Number(match[2]):end;if(start>end||end>=stat.size){res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end();return;}}
    const headers={'Content-Type':mime,'Content-Length':end-start+1,'Accept-Ranges':'bytes'};
    if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size;
    res.writeHead(range?206:200,headers);if(req.method==='HEAD'){res.end();return;}fs.createReadStream(file,{start,end}).pipe(res);
  });
}).listen(4173,'127.0.0.1',()=>console.log('Heartzo: http://127.0.0.1:4173'));
