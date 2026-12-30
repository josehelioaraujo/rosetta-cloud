import {mkdirSync,copyFileSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';
mkdirSync('dist/assets',{recursive:true});
copyFileSync('index.html','dist/index.html');
const names=['01-mapa-equivalencias-aws-azure-google-completo.pdf', '02-mapas-mentais-kubernetes-mensageria-amostras.pdf', '03-arquitetura-sistemas-escala-amostra-ebook.pdf', '04-mapas-mentais-57-equivalencias-completo.pdf', '05-amostra-mapas-mentais-tres-nuvens.pdf', '06-equivalencia-58-identidade-agentes-ia.pdf', '07-equivalencias-59-64-folha-complementar.pdf', '08-poster-mapa-64-equivalencias.pdf'];
for (const name of names) {
  const parts=readdirSync('assets-src').filter(f=>f===name+'.b64'||f.startsWith(name+'.b64.')).sort();
  if (!parts.length) throw new Error('Missing assets-src for '+name);
  const b64=parts.map(f=>readFileSync('assets-src/'+f,'utf8')).join('').replace(/\s/g,'');
  writeFileSync('dist/assets/'+name,Buffer.from(b64,'base64'));
}
console.log('Built dist/index.html and '+names.length+' PDF assets');
