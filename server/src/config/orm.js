const store = require('./store');

function makeRecord(Model, raw) {
  const rec = Object.assign(Object.create(Model.prototype), raw);
  if (!rec._id) rec._id = store.newId();
  if (!rec.createdAt) rec.createdAt = new Date();
  if (!rec.updatedAt) rec.updatedAt = new Date();
  rec.save = async function () {
    if (Model.preSave) await Model.preSave.call(this);
    this.updatedAt = new Date();
    const docs = store.collection(Model.modelName);
    const idx = docs.findIndex(d => String(d._id) === String(this._id));
    const plain = JSON.parse(JSON.stringify(this));
    if (idx >= 0) docs[idx] = plain;
    else docs.push(plain);
    store.persist();
    return makeRecord(Model, plain);
  };
  return rec;
}

class Query {
  constructor(Model, docs, single = false) { this.Model = Model; this.docs = docs; this._single = single; this._sort = null; this._limit = null; this._select = null; this._populate = null; }
  sort(spec) { this._sort = spec; return this; }
  limit(n) { this._limit = n; return this; }
  select(fields) { this._select = fields; return this; }
  populate(field) { this._populate = field; return this; }
  _shape(doc) {
    let out = JSON.parse(JSON.stringify(doc));
    if (this._select) {
      const exclude = this._select.split(' ').filter(s => s.startsWith('-')).map(s => s.slice(1));
      if (exclude.length) exclude.forEach(k => { delete out[k]; });
      else {
        const include = this._select.split(' ').filter(Boolean);
        if (include.length) {
          const picked = {};
          include.forEach(k => { if (out[k] !== undefined) picked[k] = out[k]; });
          out = picked;
        }
      }
    }
    if (this._populate) {
      const collectionName = this._populate.charAt(0).toUpperCase() + this._populate.slice(1);
      const target = store.collection(collectionName);
      const val = out[this._populate];
      if (val) {
        const found = target.find(d => String(d._id) === String(val));
        if (found) out[this._populate] = { _id: found._id, name: found.name, email: found.email };
        else out[this._populate] = null;
      }
    }
    return out;
  }
  then(resolve, reject) {
    try {
      let docs = this.docs.map(d => this._shape(d));
      if (this._sort) {
        const [[key, dir]] = Object.entries(typeof this._sort === 'object' ? this._sort : { [this._sort]: 1 });
        docs.sort((a, b) => {
          const av = a[key] instanceof Date ? a[key].getTime() : a[key];
          const bv = b[key] instanceof Date ? b[key].getTime() : b[key];
          return (av > bv ? 1 : av < bv ? -1 : 0) * (dir === -1 ? -1 : 1);
        });
      }
      if (this._limit) docs = docs.slice(0, this._limit);
      const result = this._single ? (docs[0] ? makeRecord(this.Model, docs[0]) : null) : docs;
      return Promise.resolve(result).then(resolve, reject);
    } catch (e) { return Promise.reject(e); }
  }
}

function schemaDefaults(schema = {}) {
  const out = {};
  for (const [key, def] of Object.entries(schema)) {
    if (Array.isArray(def)) out[key] = [];
    else if (def && typeof def === 'object') {
      if ('default' in def) out[key] = typeof def.default === 'function' ? def.default() : JSON.parse(JSON.stringify(def.default));
      else if (Array.isArray(def.type)) out[key] = [];
      else if (def.type && typeof def.type === 'object') out[key] = schemaDefaults(def.type);
    }
  }
  return out;
}

class LocalModel {
  constructor(name, config) {
    this.modelName = name;
    this.prototype = config.methods || {};
    this.preSave = config.preSave;
    this.defaults = schemaDefaults(config.schema);
  }
  _filtered(filter = {}) {
    return store.collection(this.modelName).filter(d => store.matches(d, filter));
  }
  find(filter = {}) { return new Query(this, this._filtered(filter)); }
  findOne(filter = {}) { const found = this._filtered(filter)[0]; return new Query(this, found ? [found] : [], true); }
  findById(id) { return this.findOne({ _id: id }); }
  countDocuments(filter = {}) { return Promise.resolve(this._filtered(filter).length); }
  async create(data) {
    const docs = store.collection(this.modelName);
    const raw = Object.assign({ _id: store.newId(), createdAt: new Date(), updatedAt: new Date() }, JSON.parse(JSON.stringify(this.defaults)), JSON.parse(JSON.stringify(data)));
    const rec = makeRecord(this, raw);
    if (this.preSave) await this.preSave.call(rec);
    const plain = JSON.parse(JSON.stringify(rec));
    docs.push(plain);
    store.persist();
    return makeRecord(this, plain);
  }
  async findByIdAndUpdate(id, update = {}, options = {}) {
    const docs = store.collection(this.modelName);
    const idx = docs.findIndex(d => String(d._id) === String(id));
    if (idx < 0) return null;
    const merged = Object.assign({}, docs[idx], JSON.parse(JSON.stringify(update)), { updatedAt: new Date() });
    docs[idx] = merged;
    store.persist();
    const rec = makeRecord(this, merged);
    return options.select ? rec : rec;
  }
  async deleteOne(filter = {}) {
    const docs = store.collection(this.modelName);
    const idx = docs.findIndex(d => store.matches(d, filter));
    if (idx < 0) return { deletedCount: 0 };
    docs.splice(idx, 1);
    store.persist();
    return { deletedCount: 1 };
  }
  async findByIdAndDelete(id) {
    const docs = store.collection(this.modelName);
    const idx = docs.findIndex(d => String(d._id) === String(id));
    if (idx < 0) return null;
    const [removed] = docs.splice(idx, 1);
    store.persist();
    return removed;
  }
}

function createModel(name, config) {
  if (global.__BUYWISE_LOCAL_DB__) return new LocalModel(name, config);
  const mongoose = require('mongoose');
  const schema = new mongoose.Schema(config.schema, config.options || {});
  if (config.preSave) schema.pre('save', config.preSave);
  if (config.methods) Object.entries(config.methods).forEach(([k, fn]) => { schema.methods[k] = fn; });
  return mongoose.model(name, schema);
}

module.exports = { createModel, LocalModel };
