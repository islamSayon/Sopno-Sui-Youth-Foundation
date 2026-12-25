import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { openDatabase, listEntries, kinds } from './db.mjs';
import { seed } from './seed.mjs';

// Create a portable preview using fresh demo content only.
const db=openDatabase(':memory:');
seed(db);
const initial=kinds.flatMap(k=>listEntries(db,k));
db.close();
const dataUri=(file,type)=>'data:'+type+';base64,'+readFileSync(file).toString('base64');
const logo=dataUri('logo.jpg','image/jpeg');
const hero=dataUri('public/hero.svg','image/svg+xml');
const css=readFileSync('public/style.css','utf8');
let js=readFileSync('public/app.js','utf8')
  .replaceAll('/logo.jpg',logo).replaceAll('/hero.svg',hero)
  .replaceAll('location.pathname','previewPath()');
const start=js.indexOf('async function request(');
const end=js.indexOf('const kinds =',start);
js=js.slice(0,start)+`
const previewSeed = ${JSON.stringify(initial).replaceAll('<','\\u003c')};
let previewData;
try { previewData=JSON.parse(localStorage.getItem('ssyf-preview-data') || 'null'); } catch {}
previewData ||= {entries:previewSeed,media:[],messages:[]};
function persistPreview() { try { localStorage.setItem('ssyf-preview-data',JSON.stringify(previewData)); } catch {} }
function previewPath() { return location.hash.startsWith('#/') ? location.hash.slice(1) : '/'; }
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  const href=a?.getAttribute('href');
  if (href?.startsWith('/')) { e.preventDefault(); location.hash=href; }
});
window.addEventListener('hashchange',()=>refresh());
async function request(path,options={}) {
  const method=options.method || 'GET';
  const body=options.body ? JSON.parse(options.body) : {};
  if (path==='/api/content') return Object.fromEntries(['page','project','activity','team','news','gallery','donation','social','setting'].map(k=>[k,previewData.entries.filter(e=>e.kind===k && (e.status==='published' || (e.status==='scheduled' && Date.parse(e.publish_at)<=Date.now())))]));
  if (path==='/api/content-media') return previewData.media;
  if (path==='/api/editor') return previewData;
  if (path==='/api/messages') {
    previewData.messages.push({...body,id:Date.now(),state:'unread'}); persistPreview(); return {ok:true};
  }
  const entry=path.match(/^\\/api\\/editor\\/entries(?:\\/(\\d+))?$/);
  if (entry) {
    const id=Number(entry[1]) || Date.now();
    if (method==='DELETE') previewData.entries=previewData.entries.filter(e=>e.id!==id);
    else if (method==='PUT') previewData.entries=previewData.entries.map(e=>e.id===id?{...e,...body}:e);
    else previewData.entries.push({...body,id});
    persistPreview(); return {id};
  }
  const media=path.match(/^\\/api\\/editor\\/media(?:\\/(\\d+))?$/);
  if (media) {
    const id=Number(media[1]) || Date.now();
    if (method==='DELETE') previewData.media=previewData.media.filter(e=>e.id!==id);
    else if (method==='PUT') previewData.media=previewData.media.map(e=>e.id===id?{...e,...body,entry_id:Number(body.entry_id)}:e);
    else previewData.media.push({...body,id,entry_id:Number(body.entry_id)});
    persistPreview(); return {ok:true};
  }
  const message=path.match(/^\\/api\\/editor\\/messages\\/(\\d+)$/);
  if (message) {
    const id=Number(message[1]);
    if (method==='DELETE') previewData.messages=previewData.messages.filter(e=>e.id!==id);
    else previewData.messages=previewData.messages.map(e=>e.id===id?{...e,...body}:e);
    persistPreview(); return {ok:true};
  }
  throw new Error('Preview operation unavailable.');
}
`+js.slice(end);
js=js.replace("const url=new URL(location.href); url.searchParams.set('lang',lang); history.replaceState(null,'',url); render();","render();");
const linkBlock=`  document.querySelectorAll('a[href^="/"]').forEach(a=>{
    const url=new URL(a.href);
    if (url.origin===location.origin) { url.searchParams.set('lang',lang); a.href=url.pathname+url.search; }
  });`;
js=js.replace(linkBlock,'');
new Script(js);
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SSYF Website Preview</title><style>${css}</style></head><body><a class="skip" href="#main">Skip to content</a><div id="app"></div><script type="module">${js.replaceAll('</script','<\\/script')}</script></body></html>`;
writeFileSync('SSYF-Website-Preview.html',html);
writeFileSync('docs/index.html',html);
console.log('Created SSYF-Website-Preview.html and docs/index.html');
