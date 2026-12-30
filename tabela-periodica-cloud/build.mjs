import {mkdirSync,copyFileSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';
mkdirSync('dist/assets',{recursive:true});
copyFileSync('index.html','dist/index.html');
const names=['07-tabela-periodica-cloud-poster-64-posicoes.pdf'];
for (const name of names) {
  const parts=readdirSync('assets-src').filter(f=>f===name+'.b64'||f.startsWith(name+'.b64.')).sort();
  if (!parts.length) throw new Error('Missing assets-src for '+name);
  const b64=parts.map(f=>readFileSync('assets-src/'+f,'utf8')).join('').replace(/\s/g,'');
  writeFileSync('dist/assets/'+name,Buffer.from(b64,'base64'));
}
console.log('Built dist/index.html and '+names.length+' PDF assets');
