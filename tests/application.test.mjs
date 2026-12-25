import test from 'node:test';
import assert from 'node:assert/strict';
import { openDatabase, listEntries, saveEntry, deleteEntry } from '../db.mjs';
import { seed } from '../seed.mjs';
import { createApp } from '../server.mjs';

const sample = {
  kind:'project', slug:'test-project', status:'draft',
  translations:{en:{title:'Test project',summary:'Example'},bn:{title:'পরীক্ষামূলক প্রকল্প',summary:'নমুনা'}}
};
test('content can be created, translated, published and deleted', () => {
  const db=openDatabase(':memory:');
  try {
    const id=saveEntry(db,sample);
    assert.equal(listEntries(db,'project',true).length,0);
    saveEntry(db,{...sample,status:'published'},id);
    assert.equal(listEntries(db,'project',true)[0].translations.bn.title,'পরীক্ষামূলক প্রকল্প');
    assert.equal(deleteEntry(db,id),1);
    assert.equal(listEntries(db,'project').length,0);
  } finally { db.close(); }
});
test('demo data is seeded once and deleted entries stay deleted', () => {
  const db=openDatabase(':memory:');
  try {
    seed(db);
    const project=listEntries(db,'project')[0];
    deleteEntry(db,project.id);
    seed(db);
    assert.equal(listEntries(db,'project').length,0);
  } finally { db.close(); }
});
test('scheduled content becomes visible at its publication time', () => {
  const db=openDatabase(':memory:');
  try {
    const id=saveEntry(db,{...sample,status:'scheduled',publish_at:'2099-01-01T00:00:00Z'});
    assert.equal(listEntries(db,'project',true).length,0);
    saveEntry(db,{...sample,status:'scheduled',publish_at:'2000-01-01T00:00:00Z'},id);
    assert.equal(listEntries(db,'project',true).length,1);
  } finally { db.close(); }
});
test('local HTTP editor and contact form persist changes', async () => {
  const db=openDatabase(':memory:');
  const app=createApp(db);
  await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+app.address().port;
  const call=async (path,method,body) => {
    const r=await fetch(base+path,{method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});
    return {status:r.status,data:await r.json()};
  };
  try {
    const created=await call('/api/editor/entries','POST',sample);
    assert.equal(created.status,201);
    assert.equal((await call('/api/content','GET')).data.project.length,0);
    await call('/api/editor/entries/'+created.data.id,'PUT',{...sample,status:'published'});
    assert.equal((await call('/api/content','GET')).data.project.length,1);
    await call('/api/editor/media','POST',{entry_id:created.data.id,url:'/logo.jpg',media_type:'image',alt_en:'Example'});
    assert.equal((await call('/api/content-media','GET')).data.length,1);
    const message=await call('/api/messages','POST',{name:'Test',mobile:'Test number',subject:'Test',message:'Example message'});
    assert.equal(message.status,201);
    const editor=await call('/api/editor','GET');
    assert.equal(editor.data.messages.length,1);
    await call('/api/editor/messages/'+editor.data.messages[0].id,'PATCH',{state:'resolved'});
    assert.equal((await call('/api/editor','GET')).data.messages[0].state,'resolved');
    assert.equal((await fetch(base+'/projects')).status,200);
    assert.match(await (await fetch(base+'/sitemap.xml')).text(),/test-project/);
    await call('/api/editor/entries/'+created.data.id,'DELETE');
    assert.equal((await call('/api/content','GET')).data.project.length,0);
  } finally {
    await new Promise(resolve=>app.close(resolve));
    db.close();
  }
});
