const fs=require("fs");const path=require("path");const crypto=require("crypto");
const root=path.join(__dirname,"..");
function decode(manifestFile,b64Dir,outDir){
 const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,manifestFile),"utf8"));
 fs.mkdirSync(path.join(root,"dist",outDir),{recursive:true});
 let ok=0;
 for(const [name,meta] of Object.entries(manifest)){
  const b64=fs.readFileSync(path.join(root,"assets",b64Dir,name+".b64"),"utf8");
  const buf=Buffer.from(b64.replace(/\s+/g,""),"base64");
  const sha=crypto.createHash("sha256").update(buf).digest("hex");
  if(buf.length!==meta.size||sha!==meta.sha256) throw new Error("mismatch: "+name);
  fs.writeFileSync(path.join(root,"dist",outDir,name),buf); ok++;
 }
 return ok;
}
fs.mkdirSync(path.join(root,"dist"),{recursive:true});
fs.copyFileSync(path.join(root,"index.html"),path.join(root,"dist","index.html"));
console.log("decode: "+decode("audio-manifest.json","audio-b64","assets/audio")+" MP3, "+decode("img-manifest.json","img-b64","assets")+" imagem em dist/");
