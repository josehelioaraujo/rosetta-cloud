// Build step (Vercel): decodifica os MP4 dos episódios de base64 para
// arquivos reais em dist/assets/video/, para o player usar <video src>
// com URL de verdade na origem — é essa URL que a TV busca no AirPlay.
//
// Por que base64 no repo: a publicação via conector do GitHub só aceita
// arquivos UTF-8, então o MP4 binário viaja como texto .b64 e é
// materializado aqui, no build. Transformação scriptada e reproduzível:
// os bytes servidos são conferidos contra tools/video-manifest.json.
//
// Origem dos MP4 (artefato rosetta-war-room, assets/video/*-full.mp4),
// recomprimidos sem perda visual perceptível nos diagramas:
//   ffmpeg -i in.mp4 -c:v libx264 -crf 32 -preset veryfast \
//     -pix_fmt yuv420p -c:a aac -b:a 48k -ac 1 -movflags +faststart out.mp4
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.join(__dirname, "..");
const srcDir = path.join(root, "assets", "video-b64");
const outDir = path.join(root, "dist", "assets", "video");
const manifest = JSON.parse(
  fs.readFileSync(path.join(__dirname, "video-manifest.json"), "utf8")
);

fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(path.join(root, "index.html"), path.join(root, "dist", "index.html"));
fs.mkdirSync(path.join(root, "dist", "assets"), { recursive: true });
for (const f of ["app-parte1.js", "app-parte2.js", "app-parte3.js"]) {
  fs.copyFileSync(path.join(root, "assets", f), path.join(root, "dist", "assets", f));
}

let ok = 0;
for (const [name, meta] of Object.entries(manifest)) {
  const b64 = fs.readFileSync(path.join(srcDir, name + ".b64"), "utf8");
  const buf = Buffer.from(b64.replace(/\s+/g, ""), "base64");
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  if (buf.length !== meta.size || sha !== meta.sha256) {
    throw new Error(`video mismatch: ${name} size=${buf.length} sha256=${sha}`);
  }
  fs.writeFileSync(path.join(outDir, name), buf);
  ok++;
}
console.log(`decode-video: ${ok} MP4s materializados em dist/assets/video/`);
