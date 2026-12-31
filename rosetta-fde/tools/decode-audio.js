const fs=require("fs");const path=require("path");const crypto=require("crypto");
const root=path.join(__dirname,"..");
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,"audio-manifest.json"),"utf8"));
fs.mkdirSync(path.join(root,"dist","assets","audio"),{recursive:true});
fs.copyFileSync(path.join(root,"index.html"),path.join(root,"dist","index.html"));
let ok=0;
for(const [name,meta] of Object.entries(manifest)){
 const b64=fs.readFileSync(path.join(root,"assets","audio-b64",name+".b64"),"utf8");
 const buf=Buffer.from(b64.replace(/\s+/g,""),"base64");
 const sha=crypto.createHash("sha256").update(buf).digest("hex");
 if(buf.length!==meta.size||sha!==meta.sha256) throw new Error("audio mismatch: "+name);
 fs.writeFileSync(path.join(root,"dist","assets","audio",name),buf); ok++;
}
console.log("decode-audio: "+ok+" MP3 materializados em dist/assets/audio/");
