import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const webDir = path.join(root, 'www');
const sourceIndex = path.join(root, 'index.html');

if (!fs.existsSync(sourceIndex)) {
  console.error('ERRO: index.html não encontrado na raiz do repositório.');
  process.exit(1);
}

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });
fs.copyFileSync(sourceIndex, path.join(webDir, 'index.html'));

for (const file of ['icone-192.png', 'icone-512.png', 'favicon.ico']) {
  const from = path.join(root, file);
  if (fs.existsSync(from)) fs.copyFileSync(from, path.join(webDir, file));
}

for (const folder of ['assets', 'css', 'js', 'images', 'img', 'fonts']) {
  const from = path.join(root, folder);
  if (fs.existsSync(from) && fs.statSync(from).isDirectory()) {
    fs.cpSync(from, path.join(webDir, folder), { recursive: true });
  }
}

console.log('Site preparado para o aplicativo DELTA MOBILE.');
