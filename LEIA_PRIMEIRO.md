# BipNota v50.6-SC — FECHAMENTO (correcao cirurgica documental)
versionName: v50.6-SC | versionCode: 56 | applicationId: com.bipnota.atlas
Nao publicado em producao. MVP Controlado: GO (teste).
Comercial Completo: NO-GO (dependencia fisica/externa).
Sem V50.7. Bases preservadas: fechamento anterior ZIP
66c37f58...44b9, v50.6 ZIP 9d15ad0d...807c1, v50.5 da506236...426f.

## QR vetorial em PDF — subconjunto suportado (NAO e renderizador universal)
Implementado em pwa/app/app.js (extrairQrsVetoriaisPdfBytes /
rasterizarVetorPdf / listarStreamsConteudoPdf), local/offline,
decodificado com jsQR local no processador central.
SUPORTADO:
- Content streams sem filtro ou FlateDecode/Fl (ate 60 streams).
- Operadores: q, Q, cm (CTM), g, rg, k (cor de preenchimento),
  re, m, l, c (so o ponto final da curva), h,
  f, f*, B, B*, b, b* (preencher), n, S, s (descartar caminho).
- So preenchimento escuro (cinza equivalente <= 0,6); modulos do QR
  como retangulos/poligonos preenchidos; caixa delimitadora do
  subcaminho rasterizada sobre o primeiro MediaBox encontrado
  (padrao 595x842 se ausente), escala ate 3x / 1400 px.
- PDF texto (strings literais) e PDF imagem XObject: DeviceGray/
  DeviceRGB/DeviceCMYK, 1/2/4/8/16 bits, sem filtro ou FlateDecode,
  Predictor PNG; ate 40 imagens, 25 MP/imagem, PDF ate 15 MB na UI.
NAO SUPORTADO (cai para motivo simples + entrada manual, sem inventar):
- Outros filtros de stream (LZW, ASCII85, RunLength etc.), object
  streams/xref streams comprimidos, Form XObject (Do) recursivo.
- Padroes (pattern), sombreamento (shading), clipping (W), espacos
  de cor cs/sc/scn, transparencia/ExtGState, QR so em contorno
  (stroke), QR como glifo de texto, MediaBox distinto por pagina.
- Rotacao/inclinacao forte via cm: preenchimento e por caixa
  delimitadora, nao rasterizacao poligonal exata — pode nao ler.
- Imagem JPEG/DCTDecode: codigo usa createImageBitmap do navegador;
  no aparelho = BLOCKED_EXTERNAL (nao provado).

## Evidencias separadas (sem misturar)
A) Sintetico/Unitario: 19 PASS — TESTE AUTOMATIZADO SINTETICO
   (Node/DOM simulado), testes-fechamento-v506/run-t01-t18.js.
   localStorage simulado NAO e prova de persistencia em Android real.
B) Navegador real: 0 PASS nesta entrega (nao executado aqui).
C) Android/Camera fisica: BLOCKED_EXTERNAL — Samsung fisico/camera,
   instalacao/execucao do APK, JPEG/DCTDecode no aparelho.
D) NFC-e/SEF-SC real: BLOCKED_EXTERNAL — NFC-e real de SC ausente,
   consulta oficial SEF-SC (Cloudflare humano/certificado
   contabilista vinculado; consulta e ASSISTIDA, sem burlar).
Outros BLOCKED_EXTERNAL: PHP/auth servidor, Cakto PJ, rotacao do
codigo proprietario. Dados SO neste aparelho, sem nuvem; backup
JSON/CSV. APK debug NAO comercial, nao distribuir como producao.
