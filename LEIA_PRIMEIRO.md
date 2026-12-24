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
  como retangulos/poligonos preenchidos; subcaminho rasterizado com preenchimento
  poligonal exato (centro do pixel) sobre sobre o primeiro MediaBox encontrado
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
- Transformacoes cm testadas (sintetico): translacao, escala
  0.5/2, rotacao 90/180/270/45, skew 0.3, cm aninhado q/Q,
  poligono m/l/h, cor rg — complemento C01-C07.
- Imagem JPEG/DCTDecode: codigo usa createImageBitmap do navegador;
  no aparelho = BLOCKED_EXTERNAL (nao provado).

PDF sem QR / filtro ou operador nao suportado: motivo
especifico (ex. filtro_nao_suportado_LZWDecode,
operador_nao_suportado_Do_form_xobject) + entrada manual,
sem inventar chave/valor/loja — complemento C08-C13.

## Evidencias separadas (sem misturar)
Categorias de evidencia (6, sem misturar) — v50.6-SC | versionCode 56 | com.bipnota.atlas
A) Unitario/sintetico: T01-T18+T08b 19 PASS (rodada anterior, nao
   repetidos) + complemento C01-C14 (testes-complemento-v506/),
   Node/DOM simulado; sintetico nunca oficial; localStorage
   simulado nao prova persistencia Android real.
B) PWA em navegador real: NAO_EXECUTADO nesta entrega (0 PASS;
   sem navegador real neste ambiente). Parser vetorial resolveu
   transformacoes incl. rotacao 45 e skew com preenchimento
   poligonal exato; renderizador PDF maduro alternativo nao foi
   necessario nem instalado.
C) Android instalado: BLOCKED_EXTERNAL (APK instalado/executado
   no Samsung, JPEG/DCTDecode no aparelho).
D) Camera fisica: BLOCKED_EXTERNAL (camera fisica Samsung).
E) NFC-e real: BLOCKED_EXTERNAL (NFC-e real de SC ausente).
F) Consulta fiscal oficial: BLOCKED_EXTERNAL (SEF-SC; fluxo
   assistido, sem burlar Cloudflare/certificado contabilista).
Outros BLOCKED_EXTERNAL: PHP/auth servidor, Cakto PJ, rotacao
do codigo proprietario. MVP Controlado: GO | Comercial: NO-GO.

ORDEM UNICA V50.6 (24/12/2026) — v50.6-SC | versionCode 56 | com.bipnota.atlas
Consulta Secretaria da Fazenda: fluxo ASSISTIDO. Sem endpoint oficial
validado, consultarSefaz() nao chama rede, nao simula sucesso e nao
promete consulta automatica; compra fica PENDENTE fora do saldo ate
validacao humana + print/lista compartilhada e soma conferida.
Origem separada: QR | DOCUMENTO | OCR | CONSUMIDOR | OFICIAL
(somente comprovado) | PENDENTE | teste sintetico (nunca oficial).
T30: testes-ordem-unica-v506/run-t30-jornada.js (consistencia
codigo-docs-APK-assets + ausencia da promessa SEFAZ) + jornada focada.
Categorias: A) Unitario/sintetico PASS/FAIL no resultado JSON;
B) PWA navegador real NAO_EXECUTADO aqui (0 PASS);
C) Android instalado BLOCKED_EXTERNAL; D) Camera fisica/PDF JPEG
aparelho BLOCKED_EXTERNAL; E) NFC-e real SC + consulta oficial
SEF-SC BLOCKED_EXTERNAL. Nucleo Operacional/MVP Controlado: GO
(teste); Comercial Completo: NO-GO (dependencia fisica/externa).

COMANDO DEFINITIVO V50.6 (24/12/2026) — v50.6-SC | versionCode 56 | com.bipnota.atlas
Release de auditoria publicado != APK instalado != produto comercial.
APK debug compilado/assinado do fonte; instalacao/camera Samsung BLOCKED_EXTERNAL.
Retorno SEFAZ: ASSISTIDO POR PRINT/MANUAL (validar caixinhas, print lista/total,
voltar, enviar print -> OCR -> conferir soma -> pendente ate confirmar; OCR
falhou -> total manual preservando chave/data/contexto). Sem promessa de
leitura automatica de pagina externa; sem burlar Cloudflare/CAPTCHA/certificado.
T30 rigoroso: arquivo obrigatorio ausente ou versao divergente = FAIL explicito
(ler() nao trata ausente como vazio aprovado; prova negativa executada).
Categorias: A) Unitario/sintetico; B) PWA navegador real NAO_EXECUTADO aqui;
C) Android instalado BLOCKED_EXTERNAL; D) Camera fisica/PDF JPEG aparelho
BLOCKED_EXTERNAL; E) NFC-e real SC + consulta oficial SEF-SC BLOCKED_EXTERNAL.
Nucleo Operacional/MVP Controlado: GO (teste); Comercial Completo: NO-GO.
