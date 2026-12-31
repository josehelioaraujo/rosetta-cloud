// Build step (Vercel): decodifica arena.webp e os MP3 das vozes Rose/Peter
// de base64 para dist/. Publicacao via conector do GitHub so aceita UTF-8;
// os binarios viajam como texto .b64 e sao materializados aqui, conferidos
// contra tools/assets-manifest.json e tools/audio-manifest.json.
const fs=require("fs");const path=require("path");const crypto=require("crypto");
const root=path.join(__dirname,"..");
function decode(manifestFile,srcDir,dstDir){
 const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,manifestFile),"utf8"));
 fs.mkdirSync(dstDir,{recursive:true}); let ok=0;
 for(const [name,meta] of Object.entries(manifest)){
  const b64=fs.readFileSync(path.join(srcDir,name+".b64"),"utf8");
  const buf=Buffer.from(b64.replace(/\s+/g,""),"base64");
  const sha=crypto.createHash("sha256").update(buf).digest("hex");
  if(buf.length!==meta.size||sha!==meta.sha256) throw new Error("asset mismatch: "+name);
  fs.writeFileSync(path.join(dstDir,name),buf); ok++;
 }
 return ok;
}
fs.mkdirSync(path.join(root,"dist","assets"),{recursive:true});
fs.copyFileSync(path.join(root,"index.html"),path.join(root,"dist","index.html"));
const img=decode("assets-manifest.json",path.join(root,"assets"),path.join(root,"dist","assets"));
const audio=decode("audio-manifest.json",path.join(root,"assets","audio"),path.join(root,"dist","assets","audio"));
console.log("decode-assets: "+img+" imagem(ns) e "+audio+" MP3(s) materializados em dist/assets/");
