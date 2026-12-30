# Rosetta War Room

Simulações educacionais de war room por indústria. Por Hélio Andrade.
Live: https://rosetta-war-room.vercel.app · versão v5.0

- 680 cenários jogáveis em 34 indústrias, 20 cada: Payments, Varejo, Saúde, Logística, Banco, Seguros, Imóveis, Investimentos, Delivery, Locadora de carros, Mensageria, Locadora de motos, Plano de saúde, Academia, Contabilidade online, Hospedagem, Educação, Corridas, Energia solar, Monitoramento de segurança, Laboratórios, Administração hospitalar, Telecom, Venda de ingressos, Streaming de vídeo, Farmácia, Aviação, Energia elétrica, Supermercado, Games, Streaming de música, Água e saneamento, Construção e Governo digital
- Atores: Dev, SRE, Plataforma, Negócios, Suporte, Segurança, Comunicação e cliente
- Score (tempo, evidência, impacto, risco), trade-offs, causa raiz, mitigação e postmortem
- Seção "Padrão da casa": tipos de cenário, padrão de decisão do gestor da sala, decision log e organização/papéis
- Vídeo de verdade (MP4 H.264+AAC, 1280×720) narrado por Rose e Peter em PT-BR / EN / ES — 680 cenários × 3 idiomas, um arquivo contínuo por episódio, player no padrão Rosetta Book, tema claro/escuro e contraste. Como o episódio é um `<video>` com URL real, o AirPlay manda imagem e som para a TV
- Sidebar esquerda com uma pasta por indústria reunindo Lições e Vídeos categorizados, chevrons verticais/horizontais, busca, contraste e tema claro/escuro só com ícone sol/lua — mesmo estilo do Rosetta Cloud
- Autor Hélio Andrade, LinkedIn/GitHub, versão e changelog visíveis

## Como o vídeo é publicado

A publicação via conector do GitHub só aceita arquivos UTF-8, então os MP4
viajam em base64 em `assets/video-b64/*.b64` e o build da Vercel
(`vercel.json` → `node tools/decode-video.js`) os materializa como arquivos
reais em `dist/assets/video/*.mp4`, conferindo tamanho e SHA-256 contra
`tools/video-manifest.json`. Os pacotes antigos de áudio em `assets/audio*`
são da v1.4 e não são mais usados pelo player.

Conteúdo educacional e fictício; não representa incidentes reais de nenhuma empresa.
