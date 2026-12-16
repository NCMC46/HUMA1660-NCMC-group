const fs = require('node:fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
for (const entry of fs.readdirSync('public', {recursive:true, withFileTypes:true})) {
  const src = require('node:path').join(entry.parentPath, entry.name);
  const dest = require('node:path').join('dist', require('node:path').relative('public', src));
  if (entry.isDirectory()) fs.mkdirSync(dest, {recursive:true});
  if (entry.isFile()) fs.copyFileSync(src, dest);
}

// Keep the text and navigation available together on a cold connection.
const read = name => fs.readFileSync('public/' + name, 'utf8');
const script = ['catalog.js', 'app.js'].map(read).join('\n;\n').replace(/<\/script/gi, '<\\/script');
const html = read('index.html')
  .replace('<script defer src="catalog.js"></script><script defer src="app.js"></script>', '')
  .replace('</body>', () => '<script>\n' + script + '\n</script></body>');
fs.writeFileSync('dist/index.html', html);
