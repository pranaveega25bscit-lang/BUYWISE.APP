export function downloadUsersCsv(users) {
  const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const header = ['Name', 'Email', 'Role', 'Completed Topics', 'Language', 'Created At'];
  const rows = users.map(u => [
    u.name,
    u.email,
    u.role,
    (u.progress || []).filter(p => p.completed).length,
    u.language || 'en',
    u.createdAt ? new Date(u.createdAt).toISOString() : ''
  ]);
  const csv = [header, ...rows].map(r => r.map(esc).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'buywise-users.csv';
  a.click();
  URL.revokeObjectURL(url);
}
