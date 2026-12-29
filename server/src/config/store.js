const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'buywise-db.json');
let state = null;

function load() {
  if (state) return state;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DATA_FILE)) {
    try { state = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
    catch { state = {}; }
  } else state = {};
  return state;
}

function persist() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(load(), null, 2), 'utf8');
  fs.renameSync(tmp, DATA_FILE);
}

function collection(name) {
  const db = load();
  if (!db[name]) { db[name] = []; persist(); }
  return db[name];
}

function getPath(obj, key) {
  return key.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);
}

function matchValue(val, cond) {
  if (cond && typeof cond === 'object' && !(cond instanceof RegExp)) {
    if (cond.$regex) {
      const re = new RegExp(cond.$regex, cond.$options || '');
      return typeof val === 'string' && re.test(val);
    }
    if (cond.$in) return cond.$in.includes(val);
    if (cond.$ne) return val !== cond.$ne;
    if (cond.$gte != null && val < cond.$gte) return false;
    if (cond.$lte != null && val > cond.$lte) return false;
    return true;
  }
  if (cond instanceof RegExp) return typeof val === 'string' && cond.test(val);
  if (val && cond && String(val._id || val) === String(cond)) return true;
  return String(val) === String(cond);
}

function matches(doc, filter = {}) {
  return Object.keys(filter).every(key => {
    const cond = filter[key];
    if (key === '$or') return Array.isArray(cond) && cond.some(sub => matches(doc, sub));
    const val = getPath(doc, key);
    if (Array.isArray(val) && typeof cond !== 'object') return val.some(v => matchValue(v, cond));
    return matchValue(val, cond);
  });
}

function newId() { return crypto.randomBytes(12).toString('hex'); }

module.exports = { load, persist, collection, matches, newId, DATA_FILE };
