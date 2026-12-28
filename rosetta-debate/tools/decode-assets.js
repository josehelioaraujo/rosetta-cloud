// Build step (Vercel): decodifica assets/arena.webp de base64 para
// dist/assets/arena.webp. Publicacao via conector do GitHub so aceita
// UTF-8; a imagem viaja como texto .b64 e e materializada aqui,
// conferida contra tools/assets-manifest.json.
const fs=require("fs");const path=require("path");const crypto=require("crypto");
const root=path.join(__dirname,"..");
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,"assets-manifest.json"),"utf8"));
fs.mkdirSync(path.join(root,"dist","assets"),{recursive:true});
fs.copyFileSync(path.join(root,"index.html"),path.join(root,"dist","index.html"));
let ok=0;
for(const [name,meta] of Object.entries(manifest)){
 const b64=fs.readFileSync(path.join(root,"assets",name+".b64"),"utf8");
 const buf=Buffer.from(b64.replace(/\s+/g,""),"base64");
 const sha=crypto.createHash("sha256").update(buf).digest("hex");
 if(buf.length!==meta.size||sha!==meta.sha256) throw new Error("asset mismatch: "+name);
 fs.writeFileSync(path.join(root,"dist","assets",name),buf); ok++;
}
console.log("decode-assets: "+ok+" arquivo(s) materializado(s) em dist/assets/");
