// Local dev server for the insane3.5 project (serves project root; site at /site/)
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const assets=path.join(root,'site','assets');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json'};
http.createServer((q,s)=>{
  const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST','Access-Control-Allow-Headers':'*'};
  if(q.method==='OPTIONS'){s.writeHead(204,cors);return s.end();}
  const u=new URL(q.url,'http://x');
  if(q.method==='POST'&&u.pathname==='/__save'){ // dev-only: save generated asset into site/assets
    const name=path.basename(u.searchParams.get('name')||''); if(!/^[\w.-]+\.(png|jpg)$/.test(name)){s.writeHead(400,cors);return s.end('bad name');}
    const chunks=[];q.on('data',c=>chunks.push(c));q.on('end',()=>{fs.writeFileSync(path.join(assets,name),Buffer.concat(chunks));s.writeHead(200,cors);s.end('ok');});return;}
  let f=path.join(root,decodeURIComponent(u.pathname));
  if(!f.startsWith(root)){s.writeHead(403);return s.end();}
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory()) f=path.join(f,'index.html');
  if(!fs.existsSync(f)){s.writeHead(404,cors);return s.end('not found');}
  s.writeHead(200,{...cors,'Content-Type':mime[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(f).pipe(s);
}).listen(8765,'127.0.0.1',()=>console.log('up http://127.0.0.1:8765/site/'));
