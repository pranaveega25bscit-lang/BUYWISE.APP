const fs = require('fs');
const path = require('path');
const store = require('../server/src/config/store');

const action = process.argv[2];
const target = process.argv[3];

if (!['backup', 'restore'].includes(action)) {
  console.error('Usage: node scripts/db-backup.js backup [file] | restore <file>');
  process.exit(1);
}

if (action === 'backup') {
  const out = target || path.join(__dirname, '..', 'backups', `buywise-backup-${new Date().toISOString().slice(0, 10)}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  store.persist();
  const raw = fs.readFileSync(path.join(__dirname, '..', 'server', 'data', 'buywise-db.json'), 'utf8');
  fs.writeFileSync(out, raw, 'utf8');
  console.log('Backup written to', out);
} else {
  if (!target || !fs.existsSync(target)) { console.error('Backup file not found:', target); process.exit(1); }
  const parsed = JSON.parse(fs.readFileSync(target, 'utf8'));
  if (!parsed || typeof parsed !== 'object') { console.error('Invalid backup format'); process.exit(1); }
  const dbPath = path.join(__dirname, '..', 'server', 'data', 'buywise-db.json');
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  fs.writeFileSync(dbPath, JSON.stringify(parsed, null, 2), 'utf8');
  console.log('Database restored from', target);
}
