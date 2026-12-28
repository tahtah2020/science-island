/* Owner tool (28 Dec 2026): encrypt the questions of a closed part (chapters.js: vault: true), so they can live in this PUBLIC repo.
     node tools/lock.js <chapter id> <questions file OUTSIDE this repo>
   Needs no secret: only locked/master.pub (the owner makes the master key once on admin.html#locks and sends its public half).
   locked/<id>.json = { v, id, n, pub, priv, q }
     pub  = the part's own public key; q = the questions sealed with it
     priv = the part's private key, sealed with the master key: admin.html opens it and keeps it in Firestore vault/<id> { k }, where only a valid code reads it (SI.vault)
     node tools/lock.js --exam <id> <exam page .html OUTSIDE this repo>     (29 Dec 2026, term exams)
   id = an id of chapters.js TERM_EXAMS. Writes locked/<id>.json { v, id, pack, q } sealed with the key of the grade's subscription, whose key pair is
   locked/pack_<grade>.json (made at the first exam of the grade; the owner then opens admin.html#locks once). One code opens every exam of the grade.
   A later change of the questions keeps the part's key: publish the new file and nothing else is needed. --newkey makes a new key (after a leak);
   then the owner opens admin.html#locks once. sealed = { w: AES key wrapped with RSA-OAEP, i: iv, d: AES-GCM data }, all base64. */
const fs = require('fs'), path = require('path'), S = require('crypto').webcrypto.subtle, C = require('crypto').webcrypto;
const ROOT = path.join(__dirname, '..'), [id, file] = process.argv.slice(2), b64 = b => Buffer.from(b).toString('base64'), un = s => Buffer.from(s, 'base64');
const RSA = { name: 'RSA-OAEP', hash: 'SHA-256' }, stop = m => { console.log('✗ ' + m); process.exit(1); };
const pubKey = s => S.importKey('spki', un(s), RSA, false, ['encrypt']);
async function seal(pub, bytes) {
  const raw = C.getRandomValues(new Uint8Array(32)), i = C.getRandomValues(new Uint8Array(12)), k = await S.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
  return { w: b64(await S.encrypt(RSA, await pubKey(pub), raw)), i: b64(i), d: b64(await S.encrypt({ name: 'AES-GCM', iv: i }, k, bytes)) };
}
async function pair(mp) {
  const kp = await S.generateKey({ ...RSA, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ['encrypt', 'decrypt']);
  return { pub: b64(await S.exportKey('spki', kp.publicKey)), priv: await seal(fs.readFileSync(mp, 'utf8').trim(), new Uint8Array(await S.exportKey('pkcs8', kp.privateKey))) };
}
async function exam(eid, f) {
  if (!eid || !f) stop('usage: node tools/lock.js --exam <id> <exam page outside the repo>');
  if (!path.relative(ROOT, path.resolve(f)).startsWith('..')) stop('the exam page is inside the public repo: move it out');
  const g = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'chapters.js'), 'utf8'))(g);
  const e = g.TERM_EXAMS.find(x => x.id === eid); if (!e) stop(eid + ' is not an id of TERM_EXAMS in chapters.js');
  const pack = 'pack_' + e.grade, pf = path.join(ROOT, 'locked', pack + '.json'), mp = path.join(ROOT, 'locked/master.pub'), html = fs.readFileSync(f, 'utf8');
  if (!/id="?app"?/.test(html)) stop('not an exam page (no #app)');
  let P = fs.existsSync(pf) ? JSON.parse(fs.readFileSync(pf, 'utf8')) : null, neu = !P;
  if (!P) P = { v: 1, id: pack, n: 0, ...(await pair(mp)) };
  fs.writeFileSync(path.join(ROOT, 'locked', eid + '.json'), JSON.stringify({ v: 1, id: eid, pack, q: await seal(P.pub, Buffer.from(html)) }) + '\n');
  P.n = g.TERM_EXAMS.filter(x => x.id && x.grade === e.grade && fs.existsSync(path.join(ROOT, 'locked', x.id + '.json'))).length;
  fs.writeFileSync(pf, JSON.stringify(P) + '\n');
  console.log(`✓ locked/${eid}.json, ${neu ? 'NEW key of ' + pack + ': after publishing, the owner opens admin.html#locks once' : 'same key: just publish'}`);
}
if (process.argv[2] === '--exam') exam(process.argv[3], process.argv[4]).catch(e => stop(e.message));
else (async () => {
  if (!id || !file) stop('usage: node tools/lock.js <chapter id> <questions file outside the repo> [--newkey]');
  if (!path.relative(ROOT, path.resolve(file)).startsWith('..')) stop('the questions file is inside the public repo: move it out');
  const w = {}; new Function('window', fs.readFileSync(file, 'utf8'))(w);
  if (!Array.isArray(w.IDEAS) || !w.IDEAS.length) stop('no questions in the file');
  if ((w.CHAPTER || {}).id !== id) stop(`the file is for ${(w.CHAPTER || {}).id}, not ${id}`);
  const g = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'chapters.js'), 'utf8'))(g);
  if (!(g.CHAPTERS.find(c => c.id === id) || {}).vault) stop(id + ' has no vault: true in chapters.js');
  const mp = path.join(ROOT, 'locked/master.pub'), out = path.join(ROOT, 'locked', id + '.json');
  if (!fs.existsSync(mp)) stop('locked/master.pub is missing: the owner makes it on admin.html#locks');
  const old = fs.existsSync(out) && !process.argv.includes('--newkey') ? JSON.parse(fs.readFileSync(out, 'utf8')) : null;
  let pub, priv;
  if (old) ({ pub, priv } = old);
  else {
    const kp = await S.generateKey({ ...RSA, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ['encrypt', 'decrypt']);
    pub = b64(await S.exportKey('spki', kp.publicKey));
    priv = await seal(fs.readFileSync(mp, 'utf8').trim(), new Uint8Array(await S.exportKey('pkcs8', kp.privateKey)));
  }
  const n = w.IDEAS.reduce((k, I) => k + I.variants.length, 0);
  fs.writeFileSync(out, JSON.stringify({ v: 1, id, n, pub, priv, q: await seal(pub, Buffer.from(JSON.stringify(w.IDEAS))) }) + '\n');
  console.log(`✓ locked/${id}.json: ${n} questions, ${Math.round(fs.statSync(out).size / 1024)} KB, ${old ? 'same key: just publish' : 'NEW key: after publishing, the owner opens admin.html#locks once'}`);
})().catch(e => stop(e.message));
