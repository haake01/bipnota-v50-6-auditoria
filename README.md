# BipNota v50.6-SC — auditoria
versionName: v50.6-SC | versionCode: 56 | applicationId: com.bipnota.atlas
MVP Controlado: GO (teste) | Comercial Completo: NO-GO
(dependencia fisica/externa). Nao publicado em producao. Sem V50.7.
Leia LEIA_PRIMEIRO.md (QR vetorial em PDF = subconjunto suportado,
nao renderizador universal; evidencias A/B/C/D separadas).
Testes: node testes-fechamento-v506/run-t01-t18.js
(19 PASS = TESTE AUTOMATIZADO SINTETICO Node/DOM simulado;
Samsung/camera, NFC-e real SC, JPEG/DCTDecode no aparelho e
consulta oficial SEF-SC = BLOCKED_EXTERNAL).
APK: BipNota-v50.6-SC-debug.apk (debug, nao comercial).
ZIP integral e hashes: MANIFEST_SHA256.txt / SHA256SUMS.txt.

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
