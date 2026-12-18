import {mkdirSync,copyFileSync,readFileSync,writeFileSync} from 'node:fs';
mkdirSync('dist/assets',{recursive:true});
copyFileSync('index.html','dist/index.html');
for (const name of ['01-mapa-equivalencias-aws-azure-google-completo.pdf','02-mapas-mentais-kubernetes-mensageria-amostras.pdf','03-arquitetura-sistemas-escala-amostra-ebook.pdf']) {
  const b64=readFileSync('assets-src/'+name+'.b64','utf8').replace(/\s/g,'');
  writeFileSync('dist/assets/'+name,Buffer.from(b64,'base64'));
}
console.log('Built dist/index.html and 3 PDF assets');
