'use strict';
/* Ordem unica V50.6: T30 consistencia + jornada focada.
   Categoria A sintetica; B navegador real NAO_EXECUTADO aqui;
   C/D/E BLOCKED_EXTERNAL. Sintetico nunca oficial. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');
const {criarAmbiente,criarLocalStorage}=require('../testes-v47/lib/env');
const F=require('../testes-v47/fixtures');
const raiz=path.join(__dirname,'..'), pwa=path.join(raiz,'pwa/app');
const CLASS='A) Unitario/sintetico (Node/DOM simulado)';
const R=[];const t=(id,n,ok,ev)=>R.push({id,nome:n,classificacao:CLASS,status:ok?'PASS':'FAIL',ev:String(ev||'')});
const ler=rel=>{try{return fs.readFileSync(path.join(raiz,rel),'utf8')}catch(e){return ''}};
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
(async()=>{
  const ls=criarLocalStorage(); const a=criarAmbiente(pwa,{localStorage:ls});
  Object.assign(a.sandbox,{DecompressionStream,Blob,Response,TextEncoder,TextDecoder});
  const api=a.sandbox.BipNotaPuro;
  const url='https://sat.sef.sc.gov.br/nfce/consulta?p='+F.CHAVE_FISCAL+'|2|1|1|HASH';
  // QR -> pendente
  const qr=api.processarEntradaQr(url,'camera-simulada');
  let compra=api.normalizarCompra({id:'ou1',loja:'Aguardando produtos',data:'2026-12-24',total:0,itens:[],pendente:true,fonteDados:'pendente',origem:'qr-camera-simulada',chaveNfce:qr.chave,consultaSefaz:qr.url,statusCaptura:'fiscal'});
  t('OU01','QR sintetico -> pendente fora saldo, nao oficial',!!qr&&qr.oficial===false&&compra.pendente&&!api.compraConfirmada(compra),'fonte='+compra.fonteDados);
  // consultarSefaz sem rede
  const fetchesAntes=a.controlo?a.controlo.fetches.length:0;
  const sefaz=await api.consultarSefaz(url,1000);
  const fetchesDepois=a.controlo?a.controlo.fetches.length:0;
  t('OU02','consultarSefaz assistida: sem fetch, sem sucesso simulado',sefaz&&sefaz.codigo==='consulta-assistida'&&sefaz.assistida===true&&!(sefaz.total>0)&&fetchesDepois===fetchesAntes,'codigo='+(sefaz&&sefaz.codigo)+' fetches='+fetchesAntes+'->'+fetchesDepois);
  compra.motivoPendente='Fluxo assistido: abrir Secretaria da Fazenda, validar e compartilhar print.';
  a.api.estado.compras=[compra]; a.api.salvar();
  // DANFE sintetico documento
  const okDanfe=api.aplicarDanfeNaCompra(compra,Object.assign({},api.parseDanfeSefaz(F.danfeFiscal({})),{chave:F.CHAVE_FISCAL,origem:'teste-sintetico'}));
  t('OU03','DANFE sintetico soma 38,88 fonte teste fora saldo',compra.total===38.88&&compra.fonteDados==='teste'&&!api.compraConfirmada(compra),'total='+compra.total+' fonte='+compra.fonteDados+' ok='+okDanfe);
  // documento assistido nao oficial
  let c2=api.normalizarCompra({id:'ou2',loja:'Aguardando',data:'2026-12-24',total:0,itens:[],pendente:true,fonteDados:'pendente',chaveNfce:F.CHAVE_FISCAL});
  api.aplicarDanfeNaCompra(c2,Object.assign({},api.parseDanfeSefaz(F.danfeFiscal({})),{chave:F.CHAVE_FISCAL,origem:'documento-importado'}));
  t('OU04','Documento assistido fonte=documento, nunca oficial',c2.fonteDados==='documento'&&api.rotuloFonteDados(c2).includes('documento'),'fonte='+c2.fonteDados);
  let c3=api.normalizarCompra({id:'ou3',loja:'L',data:'2026-12-24',total:10,itens:[{nome:'A',valor:10}],pendente:false,fonteDados:'qr'});
  t('OU05','Origens QR/DOCUMENTO/OCR/CONSUMIDOR/OFICIAL/PENDENTE separadas',
    ['qr','documento','ocr','consumidor','oficial','pendente'].every(f=>api.fonteDadosValida(f)===f)&&api.fonteDadosValida('x')==='pendente'&&c3.fonteDados==='qr','labels distintos');
  // salvar fechar/reabrir historico detalhes CSV backup
  compra=api.normalizarCompra(compra); a.api.estado.compras=[compra]; a.api.salvar();
  const b=criarAmbiente(pwa,{localStorage:ls}); const rec=b.api.estado.compras.find(x=>x.id==='ou1');
  const hist=b.sandbox.BipNotaPuro.filtrarHistorico(b.api.estado.compras,'arroz');
  t('OU06','Fechar/reabrir + historico + detalhes',!!rec&&rec.total===38.88&&rec.itens.length===3&&hist.some(x=>x.id==='ou1'),'itens='+(rec&&rec.itens.length));
  const csv=b.sandbox.BipNotaPuro.gerarCsvCompras([rec]); fs.writeFileSync(path.join(__dirname,'jornada-ordem-unica.csv'),csv);
  t('OU07','CSV aberto nao oficial',csv.includes('38,88')&&csv.includes('Documento de teste')&&!csv.includes('Confirmado por fonte oficial'),csv.split('\r\n')[1].slice(0,90));
  const backup=b.sandbox.BipNotaPuro.montarBackupExportavel(b.api.estado,[]);
  const val=b.sandbox.BipNotaPuro.validarBackup(JSON.parse(JSON.stringify(backup)));
  const ls2=criarLocalStorage(); const d=criarAmbiente(pwa,{localStorage:ls2});
  d.api.estado=JSON.parse(JSON.stringify(backup)); delete d.api.estado._bipnota_backup; delete d.api.estado.fotosOriginais; d.api.salvar();
  const e=criarAmbiente(pwa,{localStorage:ls2}); const rec3=e.api.estado.compras.find(x=>x.id==='ou1');
  t('OU08','Backup JSON validar+restaurar',val.ok&&!!rec3&&rec3.total===38.88,'validar='+val.ok);
  // T30 consistencia global + ausencia promessa
  const erros=[]; const exige=(c,m)=>{if(!c)erros.push(m)};
  exige(api.APP_VERSAO==='v50.6-SC','APP_VERSAO');
  const docs=['LEIA_PRIMEIRO.md','README.md','MANUAL-INSTALACAO.txt','MANUAL-USUARIO.txt','MATRIZ-FUNCIONALIDADES.txt','MATRIZ-PASS-FAIL-BLOCKED.txt','INSTRUCOES-TESTE.txt','RESULTADOS-TESTES.txt','RELATORIO-FECHAMENTO-V50-6.txt','pwa/app/README.md'];
  for(const rel of docs){const dtx=ler(rel); exige(dtx.includes('v50.6-SC'),rel+' versao'); exige(/versionCode[: ]+56/.test(dtx),rel+' code56'); exige(dtx.includes('com.bipnota.atlas'),rel+' id'); exige(/assistid/i.test(dtx),rel+' sem fluxo assistido');}
  const codigoUi=['pwa/app/app.js','pwa/app/index.html','android/projeto/app/src/main/assets/bipnota/app.js','android/projeto/app/src/main/assets/bipnota/index.html'];
  const promessa='consulta a Secretaria da Fazenda '+'sozinho'; // montada p/ nao conter a promessa literal
  for(const rel of codigoUi){const c=ler(rel); exige(!c.includes(promessa),rel+' contem promessa SEFAZ'); exige(!c.includes('extrai loja, itens e total. Pode guardar'),rel+' promessa extracao');}
  exige(ler('pwa/app/app.js').includes("codigo:'consulta-assistida'"),'consultarSefaz sem assistida');
  exige(!/fetch\(urlConsulta/.test(ler('pwa/app/app.js')),'fetch consulta-sefaz ainda presente');
  exige(/subconjunto suportado/.test(ler('LEIA_PRIMEIRO.md')),'LEIA vetorial');
  const gradle=ler('android/projeto/app/build.gradle');
  exige(/versionCode 56/.test(gradle)&&/versionName 'v50\.6-SC'/.test(gradle)&&/applicationId 'com\.bipnota\.atlas'/.test(gradle),'gradle');
  exige(/--version-code 56 --version-name v50\.6-SC/.test(ler('build-manual.sh')),'build-manual');
  // assets = PWA
  const lista=(dir,pre='')=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(en=>en.isDirectory()?lista(path.join(dir,en.name),pre+en.name+'/'):[pre+en.name]);
  const arq=lista(pwa).sort(), assetsDir=path.join(raiz,'android/projeto/app/src/main/assets/bipnota');
  exige(JSON.stringify(arq)===JSON.stringify(lista(assetsDir).sort()),'lista assets');
  for(const rel of arq) exige(hash(fs.readFileSync(path.join(pwa,rel)))===hash(fs.readFileSync(path.join(assetsDir,rel))),'asset '+rel);
  // APK asset
  const apkPath=path.join(raiz,'BipNota-v50.6-SC-debug.apk'); exige(fs.existsSync(apkPath),'APK ausente');
  if(fs.existsSync(apkPath)){const apk=fs.readFileSync(apkPath),ent={};
    for(let i=0;i+30<=apk.length;){if(apk.readUInt32LE(i)!==0x04034b50)break;const met=apk.readUInt16LE(i+8),tc=apk.readUInt32LE(i+18),tn=apk.readUInt16LE(i+26),te=apk.readUInt16LE(i+28);const nome=apk.slice(i+30,i+30+tn).toString('utf8');const ini=i+30+tn+te,dados=apk.slice(ini,ini+tc);try{ent[nome]=met===8?zlib.inflateRawSync(dados):dados}catch(err){} i=ini+tc;}
    exige((ent['AndroidManifest.xml']||Buffer.alloc(0)).includes(Buffer.from('v50.6-SC','utf16le')),'APK versionName');
    exige((ent['AndroidManifest.xml']||Buffer.alloc(0)).includes(Buffer.from('com.bipnota.atlas','utf16le')),'APK id');
    exige(!!ent['assets/bipnota/app.js']&&hash(ent['assets/bipnota/app.js'])===hash(fs.readFileSync(path.join(pwa,'app.js'))),'APK asset app.js');
    exige(!(ent['assets/bipnota/app.js']||Buffer.alloc(0)).includes(Buffer.from(promessa)),'APK promessa SEFAZ');}
  t('T30','Consistencia codigo-docs-APK + ausencia promessa SEFAZ',erros.length===0,erros.length?erros.join('; '):'v50.6-SC/56/com.bipnota.atlas; assistido; sem promessa');
  console.log(R.map(x=>x.id+' '+x.status+' '+x.nome+' — '+x.ev).join('\n'));
  const res={pass:R.filter(x=>x.status==='PASS').length,fail:R.filter(x=>x.status==='FAIL').length};
  console.log('TOTAL',JSON.stringify(res));
  const evidencias={
    'A_unitario_sintetico':{pass:res.pass,fail:res.fail,nota:'Node/DOM simulado; localStorage simulado nao prova Android real'},
    'B_pwa_navegador_real':{status:'NAO_EXECUTADO',pass:0},
    'C_android_instalado':{status:'BLOCKED_EXTERNAL',itens:['Android instalado Samsung/emulador']},
    'D_camera_fisica':{status:'BLOCKED_EXTERNAL',itens:['Camera fisica','PDF JPEG/DCTDecode no aparelho']},
    'E_nfce_real_sefsc_oficial':{status:'BLOCKED_EXTERNAL',itens:['NFC-e real SC','consulta oficial SEF-SC']}};
  fs.writeFileSync(path.join(__dirname,'resultado-t30-jornada.json'),JSON.stringify({versao:'v50.6-SC',versionCode:56,applicationId:'com.bipnota.atlas',resumo:res,evidencias,testes:R},null,2));
  if(res.fail)process.exit(1);
})().catch(e=>{console.error(e);process.exit(2)});
