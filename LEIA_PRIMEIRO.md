# BipNota v50.6-SC
Nao publicado em producao. MVP TESTAVEL. Comercial NO-GO.
Base: v50.5-SC preservada (ZIP da506236...426f intacto).
Leia RELATORIO-V50-6-SC.txt e testes-v506/resultado-v506.json
Correcoes v50.6:
- PDF com QR como IMAGEM: extrai imagens embutidas do PDF
  (cinza/RGB/CMYK, 1/2/4/8/16 bits, FlateDecode com Predictor PNG,
  sem filtro; JPEG/DCTDecode via createImageBitmap do navegador)
  e decodifica com o jsQR local, no mesmo processador central.
  Varias imagens/paginas, baixa resolucao (amplia 3x), sem QR e
  PDF invalido tratados sem inventar. QR vetorial (retangulos)
  nao e imagem: nao decodifica, cai para entrada manual.
- Consulta assistida: interface nao promete consulta automatica
  a Fazenda; valida caixinhas e print sao do consumidor.
- Armazenamento: dados SO neste aparelho, sem nuvem/sincronizacao;
  titular+4 no mesmo aparelho; troca de celular via backup JSON.
- Versao unica v50.6-SC / versionCode 56 / com.bipnota.atlas.
Testes: v50.6 12 PASS/0 FAIL/2 BLOCKED; T01-T20 19/0/1;
Java contrato Android 26 PASS; APK debug recompilado do fonte,
apksigner v2+v3 Verifies. Regressao v50.3/v50.4/v50.5: unico
FAIL = assert de versao antiga pos-bump (esperado).
BLOCKED: QR NFC-e real SC, Samsung fisico/camera, consulta
oficial SEF-SC (Cloudflare humano/certificado contabilista),
PHP real, auth/licenca servidor, rotacao codigo proprietario,
Cakto PJ, PDF JPEG no aparelho.
