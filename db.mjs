import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
export const kinds = ['page', 'project', 'activity', 'team', 'news', 'gallery', 'donation', 'social', 'setting'];
export function openDatabase(path = join(root, 'data', 'ssyf.sqlite')) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(readFileSync(join(root, 'migrations', '001.sql'), 'utf8'));
  if (!db.prepare("SELECT value FROM app_meta WHERE key='migration-002'").get()) {
    db.exec('BEGIN');
    try {
      db.exec(readFileSync(join(root, 'migrations', '002.sql'), 'utf8'));
      db.prepare("INSERT INTO app_meta(key,value) VALUES ('migration-002','1')").run();
      db.exec('COMMIT');
    } catch (error) { db.exec('ROLLBACK'); throw error; }
  }
  return db;
}
export function listEntries(db, kind, published = false) {
  const rows = db.prepare(`SELECT * FROM entries WHERE kind = ? ${published ? "AND (status = 'published' OR (status = 'scheduled' AND datetime(publish_at) <= datetime('now')))" : ''} ORDER BY sort_order, date DESC, id DESC`).all(kind);
  return rows.map(row => ({ ...row, translations: Object.fromEntries(db.prepare('SELECT * FROM translations WHERE entry_id = ?').all(row.id).map(t => [t.language, t])) }));
}
export function saveEntry(db, item, id = null) {
  if (!kinds.includes(item.kind) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug || '')) throw new Error('Choose a content type and a lowercase URL slug.');
  if (!['draft', 'published', 'scheduled', 'archived'].includes(item.status)) throw new Error('Choose a valid publication status.');
  if (item.status === 'scheduled' && !Number.isFinite(Date.parse(item.publish_at))) throw new Error('Choose a publication date and time.');
  if (!item.translations?.en?.title?.trim() || !item.translations?.bn?.title?.trim()) throw new Error('Both language titles are required.');
  db.exec('BEGIN');
  try {
    const values = [item.kind, item.slug, item.status, Number(item.sort_order) || 0, item.category || '', item.location || '', item.date || '', item.cover || '', item.demo ? 1 : 0, item.publish_at || ''];
    if (id) {
      const result = db.prepare('UPDATE entries SET kind=?,slug=?,status=?,sort_order=?,category=?,location=?,date=?,cover=?,demo=?,publish_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(...values, id);
      if (!result.changes) throw new Error('Entry not found.');
    } else id = Number(db.prepare('INSERT INTO entries(kind,slug,status,sort_order,category,location,date,cover,demo,publish_at) VALUES (?,?,?,?,?,?,?,?,?,?)').run(...values).lastInsertRowid);
    const put = db.prepare('INSERT OR REPLACE INTO translations(entry_id,language,title,summary,body) VALUES (?,?,?,?,?)');
    for (const lang of ['en', 'bn']) {
      const t = item.translations[lang];
      put.run(id, lang, t.title.trim(), t.summary || '', t.body || '');
    }
    db.exec('COMMIT');
    return id;
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}
export function deleteEntry(db, id) { return db.prepare('DELETE FROM entries WHERE id=?').run(id).changes; }
