import { openDatabase, listEntries, saveEntry } from './db.mjs';

const examples = [
  ['page','home','Young people. Shared purpose. Brighter tomorrow.','তরুণ প্রজন্ম। অভিন্ন লক্ষ্য। উজ্জ্বল আগামী।','A youth-led space for ideas, community and meaningful change.','তরুণদের ভাবনা, সমাজ ও ইতিবাচক পরিবর্তনের একটি মঞ্চ।',''],
  ['page','about','About the foundation','ফাউন্ডেশন সম্পর্কে','Get to know Sopno Sui Youth Foundation.','স্বপ্ন ছুঁই ইয়ুথ ফাউন্ডেশন সম্পর্কে জানুন।','Add the foundation’s verified story, mission and vision here.','এখানে ফাউন্ডেশনের যাচাইকৃত ইতিহাস, লক্ষ্য ও উদ্দেশ্য যোগ করুন।'],
  ['page','mission','Mission','অভিলক্ষ্য','Editable placeholder','সম্পাদনাযোগ্য নমুনা','Add the official mission statement.','আনুষ্ঠানিক অভিলক্ষ্য যোগ করুন।'],
  ['page','vision','Vision','রূপকল্প','Editable placeholder','সম্পাদনাযোগ্য নমুনা','Add the official vision statement.','আনুষ্ঠানিক রূপকল্প যোগ করুন।'],
  ['page','contact','Contact us','যোগাযোগ','Send a message to the foundation.','ফাউন্ডেশনকে বার্তা পাঠান।','',''],
  ['page','donate','Support our work','আমাদের কাজে সহায়তা করুন','Donation instructions will be available once verified.','যাচাই সম্পন্ন হলে অনুদানের নির্দেশনা এখানে থাকবে।','',''],
  ['setting','identity','Sopno Sui Youth Foundation','স্বপ্ন ছুঁই ইয়ুথ ফাউন্ডেশন','SSYF','SSYF','',''],
  ['project','sample-project','Project showcase','প্রকল্পের নমুনা','A place for future foundation projects.','ফাউন্ডেশনের ভবিষ্যৎ প্রকল্পের জন্য একটি স্থান।','',''],
  ['activity','sample-activity','Community activities','সামাজিক কার্যক্রম','Add verified activity details in the CMS.','CMS থেকে যাচাইকৃত কার্যক্রমের তথ্য যোগ করুন।','',''],
  ['news','sample-news','Foundation updates','ফাউন্ডেশনের সংবাদ','This sample shows where published news will appear.','প্রকাশিত সংবাদ এখানে দেখা যাবে।','',''],
  ['team','sample-member','Team member placeholder','সদস্যের নমুনা','Designation to be provided','পদবি পরে যোগ করা হবে','',''],
  ['gallery','sample-gallery','Gallery collection','গ্যালারি সংগ্রহ','Photos and videos can be added later.','পরে ছবি ও ভিডিও যোগ করা যাবে।','',''],
];
export function seed(db) {
  if (db.prepare("SELECT value FROM app_meta WHERE key='seeded'").get()) return;
  for (const [kind, slug, en, bn, es, bs, eb, bb] of examples) {
    if (listEntries(db, kind).some(x => x.slug === slug)) continue;
    saveEntry(db, {kind, slug, status:'published', demo:true, translations:{
      en:{title:en,summary:es,body:eb}, bn:{title:bn,summary:bs,body:bb}
    }});
  }
  db.prepare("INSERT INTO app_meta(key,value) VALUES ('seeded','1')").run();
}
if (process.argv[1]?.endsWith('seed.mjs')) { const db = openDatabase(); seed(db); db.close(); }
