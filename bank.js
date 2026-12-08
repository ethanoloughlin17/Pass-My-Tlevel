/* Question-bank catalogue and IndexedDB content store.
   Capacity is a target manifest; this module never fabricates or claims 500k authored records. */
(()=>{
 const manifestUrl='./question-bank-manifest.json';
 const DB_NAME='pmtl-question-bank-v1', DB_VERSION=1;
 const state={manifest:null,ready:null,db:null};
 async function load(){
  if(state.manifest)return state.manifest;
  if(!state.ready)state.ready=fetch(manifestUrl).then(r=>{if(!r.ok)throw Error('Question bank manifest unavailable');return r.json()}).then(m=>{state.manifest=m;return m});
  return state.ready;
 }
 function section(unitIndex,difficultyIndex){return state.manifest?.sections.find(s=>s.unitIndex===unitIndex&&s.difficultyIndex===difficultyIndex)||null}
 function batchCount(s){return s?s.targetBatches:0}
 function validateQuestion(q){
  return !!q&&typeof q.id==='string'&&q.id.trim().length>0&&Number.isInteger(q.unitIndex)&&q.unitIndex>=0&&q.unitIndex<17&&Number.isInteger(q.difficultyIndex)&&q.difficultyIndex>=0&&q.difficultyIndex<4&&typeof q.prompt==='string'&&q.prompt.trim().length>0&&Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<q.options.length&&typeof q.explanation==='string'&&['verified','generated','draft'].includes(q.provenance);
 }
 function openDB(){
  if(state.db)return Promise.resolve(state.db);
  return new Promise((resolve,reject)=>{
   if(!('indexedDB' in window)){reject(Error('IndexedDB is not available in this browser'));return}
   const req=indexedDB.open(DB_NAME,DB_VERSION);
   req.onupgradeneeded=()=>{const db=req.result; if(!db.objectStoreNames.contains('questions')){const s=db.createObjectStore('questions',{keyPath:'id'});s.createIndex('sectionBatch',['unitIndex','difficultyIndex','batchNumber'],{unique:false});s.createIndex('provenance','provenance',{unique:false});s.createIndex('fingerprint','fingerprint',{unique:true});}if(!db.objectStoreNames.contains('meta'))db.createObjectStore('meta',{keyPath:'key'});};
   req.onsuccess=()=>{state.db=req.result;resolve(state.db)};req.onerror=()=>reject(req.error||Error('Could not open question database'));
  });
 }
 function fingerprint(q){return `${q.unitIndex}:${q.difficultyIndex}:${q.prompt.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}`}
 async function addQuestion(q){
  if(!validateQuestion(q))throw Error('Question does not match the question-bank schema');
  const db=await openDB(); const record={...q,fingerprint:fingerprint(q),batchNumber:Number.isInteger(q.batchNumber)&&q.batchNumber>=0?q.batchNumber:0,createdAt:q.createdAt||new Date().toISOString()};
  return new Promise((resolve,reject)=>{const tx=db.transaction('questions','readwrite');tx.objectStore('questions').add(record);tx.oncomplete=()=>resolve(record);tx.onerror=()=>reject(tx.error||Error('Question may be a duplicate or have an existing ID'));});
 }
 async function addBatch(questions){
  if(!Array.isArray(questions)||questions.length!==20)throw Error('A question batch must contain exactly 20 records');
  const seen=new Set();for(const q of questions){if(!validateQuestion(q))throw Error('Every question must pass schema validation');const fp=fingerprint(q);if(seen.has(fp))throw Error('Duplicate prompt detected inside this batch');seen.add(fp)}
  const db=await openDB();
  return new Promise((resolve,reject)=>{const tx=db.transaction('questions','readwrite'),store=tx.objectStore('questions');try{for(const q of questions)store.add({...q,fingerprint:fingerprint(q),batchNumber:Number.isInteger(q.batchNumber)?q.batchNumber:0,createdAt:q.createdAt||new Date().toISOString()})}catch(e){tx.abort();reject(e);return}tx.oncomplete=()=>resolve({saved:20});tx.onerror=()=>reject(tx.error||Error('Batch not saved; check IDs and duplicate prompts'));});
 }
 async function getBatch(unitIndex,difficultyIndex,batchNumber){
  const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction('questions','readonly'),idx=tx.objectStore('questions').index('sectionBatch'),req=idx.getAll(IDBKeyRange.only([unitIndex,difficultyIndex,batchNumber]),20);req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error)});
 }
 async function sectionStats(unitIndex,difficultyIndex){
  const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction('questions','readonly'),idx=tx.objectStore('questions').index('sectionBatch'),req=idx.getAll(IDBKeyRange.bound([unitIndex,difficultyIndex,0],[unitIndex,difficultyIndex,Number.MAX_SAFE_INTEGER]));req.onsuccess=()=>{const rows=req.result||[];resolve({stored:rows.length,verified:rows.filter(q=>q.provenance==='verified').length,generated:rows.filter(q=>q.provenance==='generated').length,draft:rows.filter(q=>q.provenance==='draft').length})};req.onerror=()=>reject(req.error)});
 }
 window.PMT_BANK={load,section,batchCount,validateQuestion,addQuestion,addBatch,getBatch,sectionStats,manifestUrl};
 load().catch(()=>{});
})();
