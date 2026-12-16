const fs = require('node:fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
for (const entry of fs.readdirSync('public', {recursive:true, withFileTypes:true})) {
  const src = require('node:path').join(entry.parentPath, entry.name);
  const dest = require('node:path').join('dist', require('node:path').relative('public', src));
  if (entry.isDirectory()) fs.mkdirSync(dest, {recursive:true});
  if (entry.isFile()) fs.copyFileSync(src, dest);
}
