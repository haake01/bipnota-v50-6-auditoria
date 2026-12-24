HISTORICO — contrato original 23/12; corrente = v50.6-SC/56/com.bipnota.atlas
BipNota ATLAS Fase 1 — contrato PWA->nativo (23/12/2026) — ISOLADO, SEM PUBLICAR
VEREDITO: contrato implementado nas duas pontas + APK debug recompilado e assinado.
Samsung, camera fisica, QR fisico, SEFAZ/Cloudflare real, itens/total de cupom
real: NAO PROVADO. Nada publicado; sem credenciais; captcha nunca burlado.

ONDE (copia isolada; originais preservados, hashes conferidos antes/depois)
fase1-contrato/pwa/app/                 PWA v45-atlas-fase1-local (de pwa-consolidada)
fase1-contrato/android/projeto/         Android (de android-build/projeto)
fase1-contrato/BipNota-ATLAS-fase1-debug.apk
fase1-contrato/testes/  build/ (gradle.log, build.log)  SHA256SUMS.txt
ORIGINAIS-ANTES.sha256: pwa-consolidada + android-build/projeto intactos
(sha256sum -c sem divergencia; APK anterior 55e7e5cb... inalterado).

CONTRATO IMPLEMENTADO
1) PWA detecta Android WebView (token "; wv)" no UA ou file:///android_asset/).
   Fora do WebView, fluxo navegador/PWA atual intacto.
2) Ao ler QR com chave44 SC (UF42, modelo 55/65, DV mod-11) e nao duplicado:
   pendente salvo ANTES (status aguardando-validacao-sefaz) e navega
   bipnota-atlas://sefaz?chave=<44>&registro=<id>. Botao do pendente e
   "tentar de novo" tambem chamam o nativo; retry automatico NAO abre
   SEFAZ sozinho dentro do app (validacao e manual).
3) MainActivity intercepta o esquema SO na WebView principal local,
   valida registro (^[A-Za-z0-9_-]{1,64}$) + chave SC (ContratoAtlas) e
   abre a consulta oficial https://sat.sef.sc.gov.br/nfce/consulta?p=<chave>|2|1
   em WebView SEFAZ visivel. Navegacao SEFAZ: so HTTPS *.sc.gov.br
   (allowlist, sem userinfo/porta estranha); SSL sempre cancela (nunca
   proceed); UA padrao; cookies normais, nunca extraidos.
   SEM addJavascriptInterface em nenhuma WebView (sem bridge externa).
4) Usuario valida Turnstile/captcha MANUALMENTE na pagina oficial.
   So ao tocar "Ja validei — ler itens" (e estando em pagina oficial SC)
   roda DanfeParserJs somente-leitura; Java valida estrutura
   (ok, chave confere, total>0, itens com descricao/valor, tetos) e
   injeta registro+chave do pedido.
5) Retorno vinculado: window.BipNotaAtlasReceberResultado(jsonString) na
   PWA local. PWA revalida tudo (registro existe, chave == chave do
   registro, nao duplicado, nao ja totalizado, total/itens validos),
   normaliza itens {descricao,valorTotal}->{nome,valor} e data, totaliza
   via aplicarDanfeNaCompra, salva e renderiza. Recusa retorna false e o
   nativo avisa sem totalizar.
6) Erro/cancelar/voltar/SSL/pedido invalido:
   window.BipNotaAtlasReceberErro({registro,chave,codigo}) -> pendente
   continua visivel, nunca apaga, nunca inventa total.
7) Camera: pendencia antes da camera JA EXISTIA na consolidada e foi
   verificada (abrirCamera cria+salva pendente antes do inputFoto;
   cancel/change-sem-arquivo mantem). No nativo faltava onShowFileChooser
   (botao fotografar nao abriria camera no WebView): implementado so na
   principal, com suporte a multiplos prints; cancelar devolve null e a
   pendencia fica.

ARQUIVOS ALTERADOS (so na copia fase1-contrato)
pwa/app/app.js            contrato + branch nativo + callbacks + versao
pwa/app/index.html, sw.js, manifest.webmanifest   versao v45-atlas-fase1-local
android/.../ContratoAtlas.java   NOVO: validacao pedido + allowlist pura
android/.../SefazUrlBuilder.java SC-only, host sat.sef.sc.gov.br, *.sc.gov.br
android/.../MainActivity.java    registro vinculado, callbacks resultado/erro,
                                 file chooser, extracao so em pagina oficial
android/.../assets/bipnota/*     sincronizado da PWA Fase 1 (sem consulta-sefaz.php;
                                 +LICENSE-jsQR.txt)
android/app/build.gradle         versionCode 2, versionName 0.2.0-atlas-fase1
android/AndroidManifest.xml      label "BipNota ATLAS Fase 1"
android/exemplo-resultado.json   exemplo com registro+chave SC
aplicar-contrato-pwa.py, build-manual.sh, testes/* (novos, desta execucao)

BUILD
Gradle --no-daemon assembleDebug: FALHOU (daemon, mesmo erro conhecido) —
build/gradle.log. Pipeline manual build-tools 34.0.0 (aapt2 compile/link,
javac 17, d8, zipalign, apksigner debug) OK — build/build.log.
APK: com.bipnota.atlas versionCode 2 versionName 0.2.0-atlas-fase1,
minSdk 26 targetSdk 34, 226665 bytes, apksigner verify v2+v3 true.
SHA-256 APK: ver SHA256SUMS.txt (conferir antes de instalar).
Asset app.js dentro do APK == pwa/app/app.js (hash conferido).

TESTES (testes/RESULTADOS.txt)
JS unitarios contrato: 12/12 PASS (deteccao WebView, URL exata/recusas,
salvar-antes-de-navegar, callback valido totaliza, divergencias/replay/
sem-itens recusados).
Java unitarios: 26/26 PASS (chave SC/SP/modelo/DV, registro, URL oficial,
allowlist host/https/userinfo/porta/javascript:).
Estaticos seguranca: 22/22 PASS (sem bridge, SSL cancela, UA padrao,
pendente antes da camera, cancel mantem, assets==PWA, sem php no APK).
node --check app.js/sw.js PASS.

NAO PROVADO / RISCOS
- Samsung real: instalacao, abertura, localStorage/IndexedDB em file://,
  camera via chooser, leitura QR fisico, token wv no aparelho.
- SEFAZ real: Turnstile pode recusar WebView; DOM DANFE SC pode diferir
  do parser defensivo (falha segura = pendente); redirects fora de
  *.sc.gov.br bloqueiam por desenho.
- Prova exigida: cupom real SC, fotografar so o QR, pendente aparece,
  SEFAZ abre no app, validar manualmente, "Ja validei — ler itens",
  itens/total conferem no mesmo registro e entram no saldo.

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
