const assert = require('assert');
const store = require('../server/src/config/store');

(async () => {
  global.__BUYWISE_LOCAL_DB__ = true;
  const { createModel } = require('../server/src/config/orm');
  const Model = createModel('UnitTestDocs', {
    schema: { name: String, tags: [String], score: Number, nested: { a: String } },
    options: {}
  });

  const a = await Model.create({ name: 'Alpha', tags: ['x', 'y'], score: 10, nested: { a: 'one' } });
  const b = await Model.create({ name: 'Beta', tags: ['z'], score: 20, nested: { a: 'two' } });
  assert((await Model.countDocuments()) === 2, 'countDocuments');

  const found = await Model.findOne({ 'nested.a': 'one' });
  assert(found && found.name === 'Alpha', 'dotted path filter');

  const regex = await Model.find({ name: { $regex: '^B', $options: 'i' } });
  assert(regex.length === 1 && regex[0].name === 'Beta', 'regex filter');

  const sorted = await Model.find().sort({ score: -1 }).limit(1);
  assert(sorted.length === 1 && sorted[0].score === 20, 'sort + limit');

  const selected = await Model.find().select('-score');
  assert(selected[0].score === undefined, 'select exclusion');

  a.score = 99;
  await a.save();
  const updated = await Model.findById(a._id);
  assert(updated.score === 99, 'record save persistence');

  const patched = await Model.findByIdAndUpdate(b._id, { score: 77 });
  assert(patched.score === 77, 'findByIdAndUpdate');

  assert((await Model.deleteOne({ name: 'Alpha' })).deletedCount === 1, 'deleteOne');
  assert((await Model.countDocuments()) === 1, 'count after delete');

  const docs = store.collection('UnitTestDocs');
  const idx = docs.findIndex(d => d._id === b._id);
  docs.splice(idx, 1);
  store.persist();

  console.log('ALL STORE UNIT TESTS PASSED');
})().catch(e => { console.error(e); process.exit(1); });
