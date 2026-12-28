// Build step (Vercel): decodifica os MP3 do videocast de base64 para
// arquivos reais em dist/assets/videocast/. Publicacao via conector do
// GitHub so aceita UTF-8; o audio viaja como texto .b64 e e materializado
// aqui, conferido contra tools/audio-manifest.json.
const fs=require("fs");const path=require("path");const crypto=require("crypto");
const root=path.join(__dirname,"..");
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,"audio-manifest.json"),"utf8"));
fs.mkdirSync(path.join(root,"dist","assets","videocast"),{recursive:true});
fs.copyFileSync(path.join(root,"index.html"),path.join(root,"dist","index.html"));
for(const f of ["app-parte1.js","app-parte2.js"]) fs.copyFileSync(path.join(root,"assets",f),path.join(root,"dist","assets",f));
let ok=0;
for(const f of fs.readdirSync(path.join(root,"assets","videocast"))){
 if(f.endsWith(".mp3")){fs.copyFileSync(path.join(root,"assets","videocast",f),path.join(root,"dist","assets","videocast",f));ok++;}
}
for(const [name,meta] of Object.entries(manifest)){
 const b64=fs.readFileSync(path.join(root,"assets","videocast",name+".b64"),"utf8");
 const buf=Buffer.from(b64.replace(/\s+/g,""),"base64");
 const sha=crypto.createHash("sha256").update(buf).digest("hex");
 if(buf.length!==meta.size||sha!==meta.sha256) throw new Error("audio mismatch: "+name);
 fs.writeFileSync(path.join(root,"dist","assets","videocast",name),buf); ok++;
}
console.log("decode-audio: "+ok+" MP3s materializados em dist/assets/videocast/");
