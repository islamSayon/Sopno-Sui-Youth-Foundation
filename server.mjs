import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDatabase, listEntries, saveEntry, deleteEntry, kinds } from './db.mjs';
import { seed } from './seed.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const files = new Map([
  ['/', ['public/index.html','text/html; charset=utf-8']],
  ['/app.js',['public/app.js','text/javascript; charset=utf-8']],
  ['/style.css',['public/style.css','text/css; charset=utf-8']],
  ['/hero.svg',['public/hero.svg','image/svg+xml']],
  ['/logo.jpg',['logo.jpg','image/jpeg']]
]);
function send(res, status, data) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8'});
  res.end(JSON.stringify(data));
}
const html = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const publicRoutes = {about:'about',contact:'contact',donate:'donate',projects:'project',activities:'activity',news:'news',gallery:'gallery',team:'team'};
function publicPaths(db) {
  const paths = ['/','/about','/contact','/donate','/projects','/activities','/news','/gallery','/team'];
  for (const [route,kind] of Object.entries(publicRoutes)) {
    if (['about','contact','donate'].includes(route)) continue;
    for (const e of listEntries(db,kind,true)) paths.push('/'+route+'/'+e.slug);
  }
  return paths;
}
function pageMetadata(db, path, lang) {
  const parts=path.split('/').filter(Boolean);
  let entry;
  if (!parts.length) entry=listEntries(db,'page',true).find(e=>e.slug==='home');
  else if (['about','contact','donate'].includes(parts[0])) entry=listEntries(db,'page',true).find(e=>e.slug===parts[0]);
  else if (parts.length===2 && publicRoutes[parts[0]]) entry=listEntries(db,publicRoutes[parts[0]],true).find(e=>e.slug===parts[1]);
  const t=entry?.translations?.[lang];
  return {title:t?.title || 'Sopno Sui Youth Foundation',description:t?.summary || 'Sopno Sui Youth Foundation'};
}
async function readBody(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return JSON.parse(body || '{}');
}
export function createApp(db) {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    try {
      if (path === '/robots.txt' && req.method === 'GET') {
        res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});
        return res.end('User-agent: *\nDisallow: /admin\nDisallow: /api/\n'+(process.env.SITE_URL ? 'Sitemap: '+process.env.SITE_URL.replace(/\/$/,'')+'/sitemap.xml\n' : ''));
      }
      if (path === '/sitemap.xml' && req.method === 'GET') {
        const origin=(process.env.SITE_URL || 'http://127.0.0.1:'+(req.socket.localPort || 3000)).replace(/\/$/,'');
        const urls=publicPaths(db).flatMap(p=>['en','bn'].map(l=>`<url><loc>${html(origin+p+'?lang='+l)}</loc></url>`)).join('');
        res.writeHead(200,{'Content-Type':'application/xml; charset=utf-8'});
        return res.end('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>');
      }
      if (path === '/api/content' && req.method === 'GET') {
        return send(res, 200, Object.fromEntries(kinds.map(k => [k, listEntries(db, k, true)])));
      }
      // Local development editor. This application is not intended for public deployment.
      if (path === '/api/editor' && req.method === 'GET') {
        return send(res, 200, {entries:kinds.flatMap(k => listEntries(db,k)), media:db.prepare('SELECT * FROM media ORDER BY sort_order,id').all(), messages:db.prepare('SELECT * FROM messages ORDER BY id DESC').all()});
      }
      if (path === '/api/editor/entries' && req.method === 'POST') {
        return send(res, 201, {id:saveEntry(db, await readBody(req))});
      }
      const entry = path.match(/^\/api\/editor\/entries\/(\d+)$/);
      if (entry && req.method === 'PUT') return send(res, 200, {id:saveEntry(db, await readBody(req), Number(entry[1]))});
      if (entry && req.method === 'DELETE') return send(res, 200, {deleted:deleteEntry(db, Number(entry[1]))});
      if (path === '/api/content-media' && req.method === 'GET') {
        return send(res,200,db.prepare("SELECT media.* FROM media JOIN entries ON entries.id=media.entry_id WHERE entries.status='published' OR (entries.status='scheduled' AND datetime(entries.publish_at) <= datetime('now')) ORDER BY media.sort_order,media.id").all());
      }
      const media = path.match(/^\/api\/editor\/media(?:\/(\d+))?$/);
      if (media && ['POST','PUT'].includes(req.method)) {
        const m = await readBody(req);
        if (!['image','video'].includes(m.media_type) || !m.url || !m.entry_id) return send(res,400,{error:'Choose an entry, media type and URL.'});
        const values = [Number(m.entry_id),m.url,m.media_type,m.alt_en || '',m.alt_bn || '',Number(m.sort_order) || 0];
        if (media[1]) db.prepare('UPDATE media SET entry_id=?,url=?,media_type=?,alt_en=?,alt_bn=?,sort_order=? WHERE id=?').run(...values,Number(media[1]));
        else db.prepare('INSERT INTO media(entry_id,url,media_type,alt_en,alt_bn,sort_order) VALUES (?,?,?,?,?,?)').run(...values);
        return send(res,200,{ok:true});
      }
      if (media?.[1] && req.method === 'DELETE') {
        db.prepare('DELETE FROM media WHERE id=?').run(Number(media[1]));
        return send(res,200,{ok:true});
      }
      if (path === '/api/messages' && req.method === 'POST') {
        const m = await readBody(req);
        if (![m.name,m.mobile,m.subject,m.message].every(v => typeof v === 'string' && v.trim())) return send(res, 400, {error:'Complete all required fields.'});
        db.prepare('INSERT INTO messages(name,mobile,email,subject,message) VALUES (?,?,?,?,?)').run(m.name.trim(),m.mobile.trim(),m.email || '',m.subject.trim(),m.message.trim());
        return send(res, 201, {ok:true});
      }
      const message = path.match(/^\/api\/editor\/messages\/(\d+)$/);
      if (message && req.method === 'PATCH') {
        const {state} = await readBody(req);
        if (!['unread','read','in-progress','resolved','archived'].includes(state)) return send(res,400,{error:'Invalid state.'});
        db.prepare('UPDATE messages SET state=? WHERE id=?').run(state,Number(message[1]));
        return send(res,200,{ok:true});
      }
      if (message && req.method === 'DELETE') {
        db.prepare('DELETE FROM messages WHERE id=?').run(Number(message[1]));
        return send(res,200,{ok:true});
      }
      if (path.startsWith('/api/')) return send(res,404,{error:'Not found.'});
      const file = files.get(path) || (req.method === 'GET' && !path.includes('.') ? files.get('/') : null);
      if (!file) { res.writeHead(404); return res.end('Not found'); }
      const status = file === files.get('/') && path !== '/admin' && !publicPaths(db).includes(path) ? 404 : 200;
      res.writeHead(status, {'Content-Type':file[1]});
      if (file === files.get('/')) {
        const lang=url.searchParams.get('lang')==='bn'?'bn':'en';
        const meta=pageMetadata(db,path,lang);
        let document=readFileSync(join(root,file[0]),'utf8')
          .replace('<html lang="en"', '<html lang="'+lang+'"')
          .replace(/<title>.*?<\/title>/, '<title>'+html(meta.title)+'</title>')
          .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="'+html(meta.description)+'"><meta property="og:title" content="'+html(meta.title)+'"><meta property="og:description" content="'+html(meta.description)+'">');
        if (process.env.SITE_URL && publicPaths(db).includes(path)) {
          document=document.replace('</head>','<link rel="canonical" href="'+html(process.env.SITE_URL.replace(/\/$/,'')+path+'?lang='+lang)+'"></head>');
        }
        return res.end(document);
      }
      res.end(readFileSync(join(root,file[0])));
    } catch (error) { send(res,400,{error:error.message || 'Unable to process request.'}); }
  });
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const db = openDatabase(); seed(db);
  const server = createApp(db);
  server.listen(Number(process.env.PORT || 3000), '127.0.0.1', () => console.log('Local SSYF preview: http://127.0.0.1:' + server.address().port));
}
