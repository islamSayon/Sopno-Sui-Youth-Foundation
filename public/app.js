const app = document.querySelector('#app');
const words = {
  en:{home:'Home',about:'About',activity:'Activities',project:'Projects',news:'News & Events',gallery:'Gallery',team:'Our Team',donation:'Donate',contact:'Contact',menu:'Menu',theme:'Theme',light:'Light',dark:'Dark',system:'System',eyebrow:'Youth & community',explore:'Explore projects',learn:'About the foundation',discover:'Discover the foundation',intro:'Explore our work, people and updates.',view:'View all',preview:'Demo content',illustration:'Illustration · Youth & community',featured:'Explore the foundation',empty:'No published content yet.',editor:'Local content editor',back:'Back to website',name:'Full name',mobile:'Mobile number',email:'Email (optional)',subject:'Subject',message:'Message',send:'Send message',sent:'Your message has been saved in this local preview.',error:'Something went wrong.',notfound:'Page not found',read:'Read more',admin:'Content editor',new:'New entry',save:'Save',cancel:'Cancel',delete:'Delete',edit:'Edit',messages:'Messages',entries:'Content',type:'Type',slug:'URL slug',status:'Status',title:'Title',summary:'Summary',body:'Body',category:'Category',location:'Location',date:'Date',cover:'Cover image URL',order:'Sort order',demo:'Demo content',confirm:'Delete this entry?',local:'Local development only · No production access controls are configured.'},
  bn:{home:'হোম',about:'পরিচিতি',activity:'কার্যক্রম',project:'প্রকল্প',news:'সংবাদ ও ইভেন্ট',gallery:'গ্যালারি',team:'আমাদের দল',donation:'অনুদান',contact:'যোগাযোগ',menu:'মেনু',theme:'থিম',light:'লাইট',dark:'ডার্ক',system:'সিস্টেম',eyebrow:'তারুণ্য ও সমাজ',explore:'প্রকল্প দেখুন',learn:'ফাউন্ডেশন সম্পর্কে',discover:'ফাউন্ডেশনকে জানুন',intro:'আমাদের কাজ, মানুষ ও সর্বশেষ সংবাদ দেখুন।',view:'সব দেখুন',preview:'নমুনা কনটেন্ট',illustration:'চিত্রকর্ম · তারুণ্য ও সমাজ',featured:'ফাউন্ডেশন ঘুরে দেখুন',empty:'এখনো প্রকাশিত কনটেন্ট নেই।',editor:'স্থানীয় কনটেন্ট এডিটর',back:'ওয়েবসাইটে ফিরুন',name:'পুরো নাম',mobile:'মোবাইল নম্বর',email:'ইমেইল (ঐচ্ছিক)',subject:'বিষয়',message:'বার্তা',send:'বার্তা পাঠান',sent:'স্থানীয় প্রিভিউতে আপনার বার্তা সংরক্ষিত হয়েছে।',error:'একটি সমস্যা হয়েছে।',notfound:'পেজ পাওয়া যায়নি',read:'বিস্তারিত',admin:'কনটেন্ট এডিটর',new:'নতুন কনটেন্ট',save:'সংরক্ষণ',cancel:'বাতিল',delete:'মুছুন',edit:'সম্পাদনা',messages:'বার্তা',entries:'কনটেন্ট',type:'ধরন',slug:'URL স্লাগ',status:'অবস্থা',title:'শিরোনাম',summary:'সারাংশ',body:'বিস্তারিত',category:'বিভাগ',location:'স্থান',date:'তারিখ',cover:'ছবির URL',order:'ক্রম',demo:'নমুনা কনটেন্ট',confirm:'এই কনটেন্ট মুছবেন?',local:'শুধু স্থানীয় ডেভেলপমেন্টের জন্য। প্রোডাকশন অ্যাক্সেস কন্ট্রোল নেই।'}
};
const requestedLanguage = new URLSearchParams(location.search).get('lang');
let lang = (requestedLanguage || localStorage.getItem('ssyf-language')) === 'bn' ? 'bn' : 'en';
if (requestedLanguage === 'bn' || requestedLanguage === 'en') localStorage.setItem('ssyf-language',lang);
let theme = localStorage.getItem('ssyf-theme') || 'system';
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  document.documentElement.dataset.theme = theme === 'system' ? (systemTheme.matches ? 'dark' : 'light') : theme;
}
systemTheme.addEventListener('change', applyTheme);
applyTheme();
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
  news:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
};
function icon(name, size=20) { return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`; }
const routes = {home:'/',about:'/about',activity:'/activities',project:'/projects',news:'/news',gallery:'/gallery',team:'/team',donation:'/donate',contact:'/contact'};
const officialLogo = '/logo.jpg';
const routeKey = () => Object.keys(routes).find(k => routes[k] === location.pathname) || '';
let content = {};
let contentMedia = [];
let editorData = null;
let editing = null;
function translated(entry) { return entry?.translations?.[lang] || entry?.translations?.en || {title:'',summary:'',body:''}; }
function page(slug) { return content.page?.find(e => e.slug === slug); }
function header(w) {
  const identity = translated(content.setting?.find(e => e.slug === 'identity')).title || 'SSYF';
  const nav = ['home','about','activity','project','news','gallery','contact'].map(k => `<a href="${routes[k]}" ${routeKey()===k?'aria-current="page"':''}>${w[k]}</a>`).join('');
  return `<header class="site-header"><div class="header-inner">
    <a class="brand" href="/" aria-label="${esc(identity)}"><img class="official-logo" src="${officialLogo}" alt=""><span>${esc(identity)}<small>SSYF</small></span></a>
    <nav id="main-nav" aria-label="${w.menu}">${nav}<a class="mobile-extra" href="/team">${w.team}</a><a class="mobile-extra" href="/donate">${w.donation}</a></nav>
    <div class="header-actions"><button id="language" class="language" aria-label="Change language">${lang==='en'?'বাংলা':'EN'}</button>
    <label class="theme-control" title="${w.theme}">${icon('sun',19)}<select id="theme" aria-label="${w.theme}">${['system','light','dark'].map(t=>`<option value="${t}" ${theme===t?'selected':''}>${w[t]}</option>`).join('')}</select></label>
    <a class="donate-button" href="/donate">${w.donation} <span>↗</span></a>
    <button id="menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${w.menu}">${icon('menu')}</button></div>
  </div></header>`;
}
function card(e, w) {
  const t = translated(e);
  const key = {project:'project',activity:'activity',news:'news',gallery:'gallery',team:'team'}[e.kind];
  const link = key ? routes[key] + '/' + encodeURIComponent(e.slug) : '/about';
  return `<article class="content-card"><div class="card-art art-${esc(e.kind)}">${e.cover ? `<img src="${esc(e.cover)}" alt="" loading="lazy">` : ''}<span>${esc(w[e.kind] || '')}</span></div>
    <div class="card-copy">${e.demo? `<small class="demo-label">${w.preview}</small>`:''}<h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p><a class="text-link" href="${link}">${w.read} ${icon('arrow',17)}</a></div></article>`;
}
function home(w) {
  const h = translated(page('home'));
  if (!h.title) h.title = translated(content.setting?.find(e=>e.slug==='identity')).title || 'SSYF';
  const parts = h.title.match(/[^.!?।]+[.!?।]?/gu)?.map(s=>s.trim()).filter(Boolean) || [h.title];
  const heading = parts.length > 1 ? `${parts.slice(0,-1).map(p=>`<span>${esc(p)}</span>`).join('')}<em>${esc(parts.at(-1))}</em>` : esc(h.title);
  return `<section class="hero"><div class="hero-inner">
    <div class="hero-copy"><div class="eyebrow"><i></i>${w.eyebrow}</div><h1>${heading}</h1>
    <p>${esc(h.summary)}</p><div class="hero-actions"><a class="primary" href="/projects">${w.explore} ${icon('arrow')}</a>
    <a class="secondary" href="/about">${w.learn}</a></div><small class="hero-note">${page('home')?.demo ? w.preview : ''}</small></div>
    <figure class="hero-figure"><img src="${esc(page('home')?.cover || '/hero.svg')}" alt=""><figcaption><span class="caption-dot"></span>${page('home')?.cover ? '' : w.illustration}</figcaption></figure>
  </div></section>
  <div class="quick-wrap"><div class="quick-links">
  ${[['about','compass'],['project','layers'],['news','news']].map(([k,i])=>`<a href="${routes[k]}"><span class="quick-icon">${icon(i,23)}</span><strong>${w[k]}</strong><span class="quick-arrow">↗</span></a>`).join('')}
  </div></div>
  <section class="section"><div class="section-heading"><div><div class="eyebrow"><i></i>SSYF</div><h2>${w.featured}</h2><p>${w.intro}</p></div></div>
  <div class="card-grid">${['project','activity','news'].flatMap(k=>(content[k]||[]).slice(0,1)).map(e=>card(e,w)).join('') || `<p>${w.empty}</p>`}</div></section>`;
}
function publicPage(w) {
  const key = routeKey();
  if (key === 'home') return home(w);
  if (['about','contact','donation'].includes(key)) {
    const p = translated(page(key === 'donation' ? 'donate' : key));
    return `<section class="section page-section"><div class="eyebrow"><i></i>SSYF</div><h1>${esc(p.title || w[key])}</h1><p class="lead">${esc(p.summary)}</p><p class="body-text">${esc(p.body)}</p>
    ${key==='contact' ? contactForm(w) : key==='about' ? `${(content.page||[]).filter(e=>!['home','about','contact','donate'].includes(e.slug)).map(e=>`<article class="plain-card"><h2>${esc(translated(e).title)}</h2><p>${esc(translated(e).body)}</p></article>`).join('')}<a class="primary" href="/team">${w.team} ${icon('arrow')}</a>` : `${(content.donation||[]).map(e=>`<article class="plain-card"><h2>${esc(translated(e).title)}</h2><p>${esc(translated(e).body)}</p></article>`).join('')}<p class="notice">${lang==='bn'?'অনলাইন পেমেন্ট কনফিগার করা হয়নি।':'Online payment is not configured.'}</p>`}</section>`;
  }
  const detail = location.pathname.match(/^\/(projects|activities|news|gallery|team)\/([^/]+)$/);
  const detailKind = detail && ({projects:'project',activities:'activity',news:'news',gallery:'gallery',team:'team'}[detail[1]]);
  if (detail) {
    const e = content[detailKind]?.find(x=>x.slug===decodeURIComponent(detail[2]));
    if (!e) return notFound(w);
    const t = translated(e);
    const media = contentMedia.filter(m=>m.entry_id===e.id).map(m=>m.media_type==='image'
      ? `<img class="detail-media" src="${esc(m.url)}" alt="${esc(m['alt_'+lang])}" loading="lazy">`
      : `<video class="detail-media" src="${esc(m.url)}" controls preload="none" aria-label="${esc(m['alt_'+lang])}"></video>`).join('');
    return `<section class="section page-section"><div class="eyebrow"><i></i>${w[detailKind]}</div><h1>${esc(t.title)}</h1><p class="lead">${esc(t.summary)}</p>${e.demo?`<small class="demo-label">${w.preview}</small>`:''}${e.cover?`<img class="detail-media" src="${esc(e.cover)}" alt="">`:''}<p class="body-text">${esc(t.body)}</p>${media}</section>`;
  }
  if (['activity','project','news','gallery','team'].includes(key)) {
    return `<section class="section page-section"><div class="eyebrow"><i></i>SSYF</div><h1>${w[key]}</h1><div class="card-grid">${(content[key]||[]).map(e=>card(e,w)).join('') || `<p>${w.empty}</p>`}</div></section>`;
  }
  return notFound(w);
}
function notFound(w) { return `<section class="section page-section"><h1>${w.notfound}</h1><a href="/">${w.home}</a></section>`; }
function contactForm(w) {
  return `<form id="contact-form" class="form-panel">${[['name','text'],['mobile','tel'],['email','email'],['subject','text']].map(([n,type])=>`<label>${w[n]}<input name="${n}" type="${type}" ${n==='email'?'':'required'}></label>`).join('')}
  <label>${w.message}<textarea name="message" rows="5" required></textarea></label><button class="primary">${w.send} ${icon('arrow')}</button><p role="status" id="form-status"></p></form>`;
}
function footer(w) {
  const name = translated(content.setting?.find(e=>e.slug==='identity')).title || 'SSYF';
  const info = translated(content.setting?.find(e=>e.slug==='footer'));
  const social = (content.social||[]).map(e=>`<a href="${esc(translated(e).body)}">${esc(translated(e).title)}</a>`).join('');
  return `<footer><div class="footer-inner"><div class="footer-brand"><a href="/" aria-label="${esc(name)}"><img class="official-logo" src="${officialLogo}" alt="" width="60" height="60"></a><div><strong>${esc(name)}</strong><p>${esc(info.summary || 'SSYF')}</p><p>${esc(info.body)}</p></div></div><div class="footer-links"><a href="/team">${w.team}</a><a href="/contact">${w.contact}</a><a href="/donate">${w.donation}</a>${social}<a href="/admin">${w.admin}</a></div></div></footer>`;
}
async function request(path, options={}) {
  const r = await fetch(path, {...options, headers:{'Content-Type':'application/json', ...options.headers}});
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Request failed');
  return data;
}
const kinds = ['page','project','activity','team','news','gallery','donation','social','setting'];
function editor(w) {
  const list = editorData?.entries || [];
  const label = k => w[k] || k;
  const selected = editing && editing !== 'new' ? list.find(e=>e.id===editing) : null;
  const field = (name, value='', type='text') => `<label>${w[name] || name}<input name="${name}" type="${type}" value="${esc(value)}"></label>`;
  const form = editing ? `<form id="entry-form" class="form-panel editor-form">
    <h2>${selected ? w.edit : w.new}</h2>
    <label>${w.type}<select name="kind">${kinds.map(k=>`<option value="${k}" ${selected?.kind===k?'selected':''}>${label(k)}</option>`).join('')}</select></label>
    ${field('slug', selected?.slug)}
    <label>${w.status}<select name="status">${['draft','published','scheduled','archived'].map(s=>`<option ${selected?.status===s?'selected':''}>${s}</option>`).join('')}</select></label>
    <label>${lang==='bn'?'প্রকাশের সময় (Scheduled হলে)':'Publish time (for Scheduled)'}<input name="publish_at" type="datetime-local" value="${localDateTime(selected?.publish_at)}"></label>
    ${field('category',selected?.category)}${field('location',selected?.location)}${field('date',selected?.date,'date')}${field('cover',selected?.cover)}
    <label>${w.order}<input name="sort_order" type="number" value="${selected?.sort_order || 0}"></label>
    <label class="check"><input type="checkbox" name="demo" ${selected?.demo?'checked':''}> ${w.demo}</label>
    ${['en','bn'].map(l=>`<fieldset><legend>${l==='en'?'English':'বাংলা'}</legend>
      <label>${w.title}<input name="${l}_title" required value="${esc(selected?.translations?.[l]?.title)}"></label>
      <label>${w.summary}<textarea name="${l}_summary">${esc(selected?.translations?.[l]?.summary)}</textarea></label>
      <label>${w.body}<textarea name="${l}_body" rows="4">${esc(selected?.translations?.[l]?.body)}</textarea></label></fieldset>`).join('')}
    <div class="form-actions"><button class="primary">${w.save}</button><button type="button" id="cancel-edit" class="secondary">${w.cancel}</button></div><p id="editor-status" role="status"></p></form>` : '';
  return `<section class="section page-section editor"><div class="editor-brand"><img class="official-logo" src="${officialLogo}" alt="" width="64" height="64"><div class="eyebrow"><i></i>SSYF CMS</div></div><h1>${w.editor}</h1>
    <p class="notice">${w.local}</p><a class="text-link" href="/">← ${w.back}</a>
    ${form || `<div class="editor-heading"><h2>${w.entries}</h2><button id="new-entry" class="primary">+ ${w.new}</button></div>
    <div class="editor-list">${list.map(e=>`<div><span><small>${esc(label(e.kind))} · ${esc(e.status)}</small><strong>${esc(translated(e).title)}</strong></span>
    <span><button data-edit="${e.id}">${w.edit}</button><button data-delete="${e.id}">${w.delete}</button></span></div>`).join('')}</div>
    <h2>${lang==='bn'?'মিডিয়া':'Media'}</h2><div class="media-editor">
    ${[...(editorData?.media||[]),null].map(m=>`<details><summary>${m ? esc(m.url) : '+ '+(lang==='bn'?'মিডিয়া যোগ করুন':'Add media')}</summary>
      <form class="form-panel media-form" data-id="${m?.id || ''}">
      <label>${w.entries}<select name="entry_id">${list.map(e=>`<option value="${e.id}" ${m?.entry_id===e.id?'selected':''}>${esc(translated(e).title)}</option>`).join('')}</select></label>
      <label>${w.type}<select name="media_type">${['image','video'].map(t=>`<option ${m?.media_type===t?'selected':''}>${t}</option>`).join('')}</select></label>
      <label>URL<input name="url" required value="${esc(m?.url)}"></label>
      <label>Alt · English<input name="alt_en" value="${esc(m?.alt_en)}"></label>
      <label>Alt · বাংলা<input name="alt_bn" value="${esc(m?.alt_bn)}"></label>
      <label>${w.order}<input name="sort_order" type="number" value="${m?.sort_order || 0}"></label>
      <div class="form-actions"><button class="primary">${w.save}</button>${m?`<button type="button" data-media-delete="${m.id}">${w.delete}</button>`:''}</div><p role="status"></p></form></details>`).join('')}</div>
    <h2>${w.messages}</h2><div class="editor-list">${(editorData?.messages||[]).map(m=>`<div class="message-row"><span><strong>${esc(m.subject)}</strong><small>${esc(m.name)} · ${esc(m.mobile)} · ${esc(m.email)}</small><p>${esc(m.message)}</p></span>
    <span><select data-state="${m.id}">${['unread','read','in-progress','resolved','archived'].map(s=>`<option ${m.state===s?'selected':''}>${s}</option>`).join('')}</select><button data-message-delete="${m.id}">${w.delete}</button></span></div>`).join('') || `<p>${w.empty}</p>`}</div>`}
    </section>`;
}
function bind(w) {
  document.querySelector('#language').onclick = () => {
    lang = lang==='en'?'bn':'en'; localStorage.setItem('ssyf-language',lang);
    const url=new URL(location.href); url.searchParams.set('lang',lang); history.replaceState(null,'',url); render();
  };
  document.querySelector('#theme').onchange = e => { theme=e.target.value; localStorage.setItem('ssyf-theme',theme); applyTheme(); };
  document.querySelector('#menu-toggle').onclick = e => {
    const button=e.currentTarget; const open=button.getAttribute('aria-expanded')!=='true';
    button.setAttribute('aria-expanded',String(open)); document.querySelector('#main-nav').classList.toggle('open',open);
  };
  const contact = document.querySelector('#contact-form');
  if (contact) contact.onsubmit = async e => {
    e.preventDefault(); const status=document.querySelector('#form-status');
    try { await request('/api/messages',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(contact)))}); contact.reset(); status.textContent=w.sent; }
    catch { status.textContent=w.error; }
  };
  document.querySelector('#new-entry')?.addEventListener('click',()=>{editing='new'; render();});
  document.querySelector('#cancel-edit')?.addEventListener('click',()=>{editing=null; render();});
  document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{editing=Number(b.dataset.edit); render();});
  document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{
    if (!confirm(w.confirm)) return;
    try { await request('/api/editor/entries/'+b.dataset.delete,{method:'DELETE'}); await refresh(); } catch { alert(w.error); }
  });
  document.querySelectorAll('[data-state]').forEach(b=>b.onchange=async()=>{
    try { await request('/api/editor/messages/'+b.dataset.state,{method:'PATCH',body:JSON.stringify({state:b.value})}); await refresh(); } catch { alert(w.error); }
  });
  document.querySelectorAll('[data-message-delete]').forEach(b=>b.onclick=async()=>{
    if (!confirm(w.confirm)) return;
    try { await request('/api/editor/messages/'+b.dataset.messageDelete,{method:'DELETE'}); await refresh(); } catch { alert(w.error); }
  });
  document.querySelectorAll('.media-form').forEach(form=>form.onsubmit=async e=>{
    e.preventDefault(); const id=form.dataset.id;
    try { await request('/api/editor/media'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify(Object.fromEntries(new FormData(form)))}); await refresh(); }
    catch (err) { form.querySelector('[role="status"]').textContent=err.message; }
  });
  document.querySelectorAll('[data-media-delete]').forEach(b=>b.onclick=async()=>{
    if (!confirm(w.confirm)) return;
    try { await request('/api/editor/media/'+b.dataset.mediaDelete,{method:'DELETE'}); await refresh(); } catch { alert(w.error); }
  });
  const form=document.querySelector('#entry-form');
  if (form) form.onsubmit=async e=>{
    e.preventDefault(); const f=Object.fromEntries(new FormData(form));
    const item={kind:f.kind,slug:f.slug,status:f.status,category:f.category,location:f.location,date:f.date,cover:f.cover,sort_order:f.sort_order,demo:!!f.demo,publish_at:f.publish_at ? new Date(f.publish_at).toISOString() : '',
      translations:Object.fromEntries(['en','bn'].map(l=>[l,{title:f[l+'_title'],summary:f[l+'_summary'],body:f[l+'_body']}]))};
    try {
      await request('/api/editor/entries'+(editing==='new'?'':'/'+editing),{method:editing==='new'?'POST':'PUT',body:JSON.stringify(item)});
      editing=null; await refresh();
    } catch (err) { document.querySelector('#editor-status').textContent=err.message; }
  };
}
function render() {
  const w=words[lang]; document.documentElement.lang=lang;
  const title = translated(page(routeKey())).title || w[routeKey()] || 'SSYF';
  document.title = location.pathname==='/' ? 'Sopno Sui Youth Foundation' : title+' | SSYF';
  app.innerHTML=header(w)+`<main id="main">${location.pathname==='/admin'?editor(w):publicPage(w)}</main>`+footer(w);
  document.querySelectorAll('a[href^="/"]').forEach(a=>{
    const url=new URL(a.href);
    if (url.origin===location.origin) { url.searchParams.set('lang',lang); a.href=url.pathname+url.search; }
  });
  bind(w);
}
function localDateTime(value) {
  const d = new Date(value);
  if (!value || !Number.isFinite(d.getTime())) return '';
  return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
}
async function refresh() {
  content=await request('/api/content');
  contentMedia=await request('/api/content-media');
  if (location.pathname==='/admin') editorData=await request('/api/editor');
  render();
}
refresh().catch(()=>{app.innerHTML='<p>Unable to load the local website. Please try again.</p>';});
