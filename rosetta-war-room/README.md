# Rosetta War Room

Simulações educacionais de war room por indústria, começando por Payments. Por Hélio Andrade.
Live: https://rosetta-war-room.vercel.app · versão v1.5.1

- 20 cenários jogáveis de Payments (Pix duplicado, sistema caiu, muitas chamadas, lentidão, segurança, fraude, fila travada, conciliação divergente, erro 403, denial of service, webhook perdido, saldo divergente, cartão recusado em massa, certificado vencido, deploy ruim, banco lento, cache frio, parceiro fora, limite Pix e chargeback)
- Atores: Dev, SRE, Plataforma, Negócios, Suporte, Segurança, Comunicação e cliente
- Score (tempo, evidência, impacto, risco), trade-offs, causa raiz, mitigação e postmortem
- Seção "Padrão da casa": tipos de cenário, padrão de decisão do gestor da sala, decision log e organização/papéis
- Vídeo de verdade (MP4 H.264+AAC, 1280×720) narrado por Rose e Peter em PT-BR / EN / ES — 20 cenários × 3 idiomas, um arquivo contínuo por episódio, player no padrão Rosetta Book, tema claro/escuro e contraste. Como o episódio é um `<video>` com URL real, o AirPlay manda imagem e som para a TV
- Sidebar esquerda com a pasta Payments reunindo Lições e Vídeos categorizados
- Autor Hélio Andrade, LinkedIn/GitHub, versão e changelog visíveis

## Como o vídeo é publicado

A publicação via conector do GitHub só aceita arquivos UTF-8, então os MP4
viajam em base64 em `assets/video-b64/*.b64` e o build da Vercel
(`vercel.json` → `node tools/decode-video.js`) os materializa como arquivos
reais em `dist/assets/video/*.mp4`, conferindo tamanho e SHA-256 contra
`tools/video-manifest.json`. Os pacotes antigos de áudio em `assets/audio*`
são da v1.4 e não são mais usados pelo player.

Conteúdo educacional e fictício; não representa incidentes reais de nenhuma empresa.
