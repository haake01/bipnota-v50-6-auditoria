# BipNota v50.6-SC (versionCode 56, com.bipnota.atlas) — correcao cirurgica
MVP Controlado: GO | Comercial Completo: NO-GO (dependencia fisica/externa).
QR vetorial em PDF: subconjunto suportado apenas, nao renderizador
universal (operadores/formatos em ../../LEIA_PRIMEIRO.md do pacote).
Evidencias A) 19 PASS TESTE AUTOMATIZADO SINTETICO (Node/DOM simulado);
B) Navegador real 0; C) Android/Camera BLOCKED_EXTERNAL;
D) NFC-e/SEF-SC real BLOCKED_EXTERNAL. Texto abaixo: HISTORICO.

# BipNota — MVP PWA (comercializável, local)

Aplicativo web instalável (PWA), sem servidor, sem chaves, sem custo.
Dados guardados no aparelho (localStorage), com exportar/importar backup JSON.

## Como abrir/testar
Sirva a pasta por HTTP(S) — por exemplo `python3 -m http.server 8765`
dentro de `mvp-app/` e abra `http://localhost:8765`.
Para usar no celular e instalar como app, hospede os arquivos em HTTPS
(ex.: pasta no domínio bipnota.com) e abra no Chrome do Android →
menu → "Instalar app". Câmera e voz exigem HTTPS (ou localhost).

## Funções incluídas
- **Fotografar cupom**: câmera/upload com prévia; campos editáveis de
  loja, data, itens, total e pagamento.
- **Leitura do cupom (OCR)**: tenta a leitura do próprio navegador
  (TextDetector, quando o aparelho oferece) e preenche loja/data/total/
  itens/pagamento para revisão. Sem essa função no navegador, o app
  avisa e a conferência é manual. **Não promete leitura perfeita.**
- **Comando de voz "fotografar"** abre a câmera.
- **Gasto sem cupom por voz** (Web Speech pt-BR): "gastei 50 reais no
  mercado no Pix" preenche valor, loja, categoria e pagamento para
  conferência. Sem reconhecimento de voz, cai para digitar.
- **Conversar/pedir por voz ou texto**: total do mês, maior gasto,
  gastos por pessoa/categoria/loja, registrar gasto, fotografar.
  Respostas calculadas no aparelho, sobre os dados registrados.
  A resposta também é falada (síntese de voz do navegador).
- **Histórico** com filtro por mês e busca; total do mês e categorias
  na tela inicial.
- **Relatórios do mês**: por estabelecimento, por itens, por pessoa,
  por categoria e por pagamento.
- **Titular + 4 pessoas** registrando compras, consolidadas.
- **Transferência de titularidade**: uma única vez, somente até 30 dias
  após a compra/ativação; depois trava. Fica registrada (de → para, data).
- **Presentear alguém**: botão pede quem dá o presente, nome do
  presenteado, WhatsApp ou e-mail (opcional) e mensagem (opcional).
  Gera registro e cartão presente físico imprimível/compartilhável
  ("Você ganhou de presente de Fulano", código + QR gerado no aparelho,
  sem backend; biblioteca qrcodejs MIT vendorizada em `qrcode.min.js`),
  imagem PNG do cartão para compartilhar/baixar e texto pronto para
  WhatsApp/e-mail. **Nada é enviado automaticamente** — a pessoa revisa
  e envia. **Ativação/start somente em 25/12 (Natal)**, informado no
  cartão, no WhatsApp e no e-mail. Transferência de titularidade ao
  presenteado até 30 dias da compra/ativação, uma única vez.
- **Ativar meu presente** (no celular de quem recebeu): em Família,
  formulário com nome completo, WhatsApp (com DDD), e-mail, código do
  presente (formato `BIP-XXXX-XXXX`, aceita minúsculas/espaços e pode vir
  pré-preenchido por link `?codigo=BIP-XXXX-XXXX`) e aceite dos Termos de
  Uso/Política de Privacidade (obrigatório). **Trava antes de 25/12/2026**:
  botão desabilitado com contagem de dias e trava também no envio do
  formulário; a partir de 25/12 libera. Ao ativar, o presenteado fica
  registrado como titular neste aparelho (nome/WhatsApp/e-mail/código/
  aceite/data guardados e exibidos), a data de ativação vira a data de
  compra/ativação do perfil e abre a janela de **transferência de
  titularidade: uma única vez, até 30 dias após a ativação**; depois trava.
  Reativação no mesmo aparelho é bloqueada. Se o presente foi gerado neste
  mesmo aparelho, o cartão é marcado como ativado.
- **Backup**: exportar/importar JSON; botão de exemplos para demonstração.
- **PWA**: manifest + service worker (abre offline depois da 1ª visita).

## Provado neste teste (2026-12-20)
- Sintaxe do `app.js` validada (`node --check`) e manifest JSON válido.
- Servido localmente: index, app.js, styles, manifest, sw e ícone
  responderam HTTP 200.

## NÃO PROVADO / limites honestos
- **NÃO PROVADO em aparelho real** (Samsung do Kleber): câmera, voz
  pt-BR, instalação PWA e leitura de cupom precisam de teste no celular.
- OCR depende do navegador/aparelho; sem TextDetector é manual.
  Nenhuma integração externa (cashback, banco, etc.) está incluída —
  isso é versão final/pós-MVP, depende de parceria/API.
- Sem servidor/conta: dados vivem num aparelho só; trocar de celular
  exige exportar/importar o backup. Sincronização entre as 5 pessoas
  em aparelhos diferentes **não** está neste MVP local.
- Código do cartão presente é um registro local de demonstração,
  não valida compra em servidor nenhum. Idem a ativação do presenteado:
  valida formato do código e dados no aparelho, sem confirmar compra/
  pagamento em servidor; a trava de 25/12 usa a data do aparelho.
- Pagamento/checkout não faz parte deste app (fica na Cakto/site).

## Arquivos
- `index.html` — telas (Início, Registrar, Histórico, Relatórios, Família)
- `app.js` — lógica completa
- `styles.css` — visual mobile
- `manifest.webmanifest`, `sw.js`, `icon.svg` — PWA
- `qrcode.min.js` — gerador de QR local (qrcodejs, licença MIT)

## Atualização 2026-12-22 (auditoria pré-demonstração)
- CORRIGIDO erro grave de valor: total digitado/falado (ex. 342.80) era
  multiplicado por 100 ao guardar. parseValor agora aceita BR e input.
- Data local do aparelho (antes UTC virava o dia à noite no Brasil).
- OCR: sem TextDetector, tenta Tesseract.js (CDN, português, só online,
  primeira leitura demora); sem internet/cupom difícil, revisão manual.
- Voz: texto parcial na tela, erro de microfone explicado, pergunta
  ("quanto gastei?") não vira registro, valores falados até milhar.
- Ícones PNG 192/512 (instalação PWA), service worker network-first
  (atualização chega; offline usa cache), atalhos Licença/Família no início.
- QR do cartão presente abre https://www.bipnota.com/app/?codigo=...
- Testes automatizados 2026-12-22: 22/22 (valores, voz, itens, código,
  trava 25/12, câmera/voz/licença presentes no código) + servidor local
  200 em todos os arquivos + licenca.php live 404 JSON p/ código inexistente.
- NÃO PROVADO: câmera, microfone/voz, OCR e instalação no Samsung real.

## Atualização 2026-12-22 (cupom gerencial)
- Detecção na leitura OCR: documento sem sinais fiscais fortes (chave de
  acesso 44 dígitos, NFC-e, documento auxiliar/DANFE, SEFAZ/QR fiscal, SAT,
  protocolo/autorização) e/ou com sinais gerenciais ("gerencial", "sem
  valor fiscal", "não fiscal", "controle interno", "orçamento", "pedido",
  "vale", "comanda") dispara alerta: sirene 3 segundos (Web Audio, sem
  arquivo) + voz pt-BR "Este documento não tem validade fiscal.
  Fotografe-o em toda a sua extensão." + aviso grande na tela.
  Gerencial explícito alerta mesmo com CNPJ impresso. Só CNPJ, sem sinal
  gerencial, não alerta (evita falso positivo em cupom mal lido).
- Opções no alerta: fotografar outra parte, fotografar de novo ou
  continuar mesmo assim (grava marcado "Documento gerencial — sem
  validade fiscal" no histórico, com nº de partes).
- Documento extenso: "Adicionar outra parte do mesmo documento"
  fotografa parte 1, 2, 3… e junta os itens antes de guardar.
- Correção: ids membro0..3 no HTML alinhados ao JS (antes membro1..4).
- Testes 2026-12-22: 27/27 (regressão valores/voz/código/trava +
  detecção: NFC-e e SAT não alertam; gerencial/comanda/pedido/orçamento/
  vale alertam) + servidor local 200 em todos os arquivos.
- NÃO PROVADO: sirene/voz/câmera/OCR em aparelho real (Samsung).

## Atualização 2026-12-22 (validade de acesso + instalação)
Regras de Kleber (2026-12-22 09:41):
- **Proprietário (Kleber)**: sem expiração, ad infinitum, atualizando com
  novas versões (service worker network-first). Ativação: abrir
  https://www.bipnota.com/app/ no celular → aba Família → "Meu acesso e
  validade" → digitar o código do proprietário (entregue a Kleber em
  particular; NÃO divulgar no site nem para terceiros) → "Ativar com
  código". Não consome vaga de fundador nem de influencer.
- **Influencer**: licença gratuita até **31/01/2027**. Ativação: aba
  Família → "Licença de influencer" → código BIP-INF + e-mail do cadastro
  (validado no servidor). Avisos escrito grande + sonoro (sirene curta +
  voz pt-BR com dias restantes e data) em 28, 29 e 30/01/2027, uma vez
  por dia ao abrir o app.
- **Usuário comum/interessado**: aba Família → "Ativar acesso de 30 dias"
  (30 dias da ativação), com os mesmos avisos 3/2/1 dias antes.
- **Expirado**: tela de bloqueio com renovação no site, ativação por
  código/influencer e exportar backup. Dados locais NÃO são apagados.
- **Instalar no celular**: cartão "Instalar no celular" na tela inicial.
  Android/Chrome: botão Instalar app ou menu ⋮ → Instalar app.
  iPhone/Safari: Compartilhar → Adicionar à Tela de Início.
  Manifest + ícones 192/512 + service worker v4.
- Limite honesto: código do proprietário é conferido no aparelho (app
  local, sem servidor); quem ler o código-fonte do app pode encontrá-lo.
  Proteção forte exige validação em servidor (pós-MVP).
- Som ao abrir: navegadores podem bloquear áudio antes do primeiro
  toque; o app tenta na abertura, toca no primeiro toque e tem botão
  "Ouvir o aviso" no banner. Aviso escrito aparece sempre.
- Testes 2026-12-22: 21/21 (dono não expira; influencer expira
  31/01/2027 com avisos 28/29/30/01 e uma vez/dia; comum 30 dias com
  avisos; regressão valores + cupom gerencial) + servidor local 200
  nos 9 arquivos.
- NÃO PROVADO: instalação, sirene/voz e ativação no Samsung do Kleber
  e nos celulares de influencers/interessados.

## Atualização 2026-12-22 (botão assinar versão definitiva)
- Nos avisos 3/2/1 dias antes (banner) e na tela de acesso expirado:
  texto "Quando a versão definitiva for lançada oficialmente, assine
  por aqui para continuar sem interrupção." + botão grande
  **"Assinar a versão definitiva"** → https://www.bipnota.com/#fundadores
  (checkout oficial quando lançado; nenhum link novo inventado).
- Service worker v5 para forçar atualização nos aparelhos.
- Testes 2026-12-22: 22/22 (botão/texto/link no banner e no expirado,
  regressão validade influencer/comum/dono, cupom gerencial, OCR)
  + servidor local 200 nos 9 arquivos.

## Atualização 2026-12-22 (registro de licenças + transferência amarrada)
- Registro central no servidor (`influencers/licencas.php`, db.json):
  licença BIP-LIC-XXXX, titular BIP-TIT-XXXX, tipo
  dono/influencer/comum/fundador/presente, ativação, expiração, status,
  histórico. CPF só hash + mascarado, nunca completo em listagem/CSV.
- App: cartão "Minha licença registrada" (nome/CPF/WhatsApp/e-mail)
  gera identificador e guarda segredo do titular neste aparelho.
- Transferência: titular atual informa nome/CPF/WhatsApp/e-mail do
  novo titular → servidor gera link com token (7 dias) + link WhatsApp
  pronto e tenta e-mail pela infra existente → novo titular abre o
  link (?transferencia=TOKEN&licenca=BIP-LIC-XXXX), confirma cadastro
  (CPF tem de conferir) → só então transfere, gera novo BIP-TIT e
  novo segredo; segredo antigo para de valer. Sem confirmação, nada
  muda. Uma transferência, até 30 dias da compra/ativação.
- Gestão Kleber: `influencers/licencas-admin.php` (admin_key do
  config.php), filtro tipo/status, exportar CSV.
- Testes 2026-12-22: 17/17 lógica PHP + endpoint HTTP + CSV local.
- NÃO PROVADO: envio automático WhatsApp (link pronto, envio manual)
  e e-mail (mail_mode atual decide; testar entregabilidade), fluxo
  ponta a ponta no Samsung/influencer após publicar.

## Atualização 2026-12-22 (código do dono curto)
- Código do proprietário agora é `[REMOVIDO-CODIGO-PROPRIETARIO]` (pedido de Kleber,
  curto). `[REMOVIDO-ALIAS-PROPRIETARIO]` e o código longo antigo continuam aceitos como alias, para não quebrar
  quem já ativou. Entregar só a Kleber, não divulgar.
- Service worker v7.

## Atualização 2026-12-22 (convite 30 dias WhatsApp)
- Link genérico https://www.bipnota.com/app/?convite=30dias ou token
  pessoal BIP-CONV-XXXX (admin licenças, uso único, válido 30 dias).
- Abre boas-vindas do Kleber, botão Instalar no celular e ativação com
  nome/WhatsApp/e-mail; registra licença comum no servidor (origem
  convite30), 30 dias, avisos 3/2/1 e botão assinar definitiva/fundador.
- Texto WhatsApp pronto em ../MUSE - BipNota - Convite 30 Dias WhatsApp - 2026-12-22.txt

## Atualização 2026-12-22 (instalar some + cadastramento 1ª abertura)
- Cartão "Instalar no celular", botão do topo e botão de instalar do
  convite NÃO aparecem quando o app já está instalado (display-mode
  standalone/fullscreen/minimal-ui, navigator.standalone iPhone,
  appinstalled guardado no aparelho) nem após cadastro/ativação
  (acesso, licença registrada, influencer, presente, cadastro inicial).
- Fluxo: instalou e abriu 1ª vez sem cadastro -> tela de cadastramento
  (nome, WhatsApp, e-mail, tipo: convite 30d / influencer código BIP-INF /
  fundador com CPF, licença 2 anos registrada / dono código [REMOVIDO-CODIGO-PROPRIETARIO]).
  Concluído -> home sem cartão de instalar. Já cadastrado -> home direto.
  No navegador sem instalar: home com cartão de instalar (ou convite).
  "Agora não" vê o app e o cadastro volta na próxima abertura.
- Service worker v9. Testes: sintaxe OK, servidor local 200 nos 9
  arquivos, 6 cenários de tela/cadastro provados em harness DOM
  (instalado sem/com cadastro, navegador, convite navegador/instalado,
  concluir cadastro dono -> home sem cartão).
- NÃO PROVADO: fluxo no Samsung real do Kleber após publicar
  (fechar e reabrir pelo ícone; se já ativou [REMOVIDO-CODIGO-PROPRIETARIO], vai direto home).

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
