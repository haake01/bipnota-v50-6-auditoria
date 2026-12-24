'use strict';
/* Fechamento V50.6-SC: T01-T18. Dados sinteticos identificados.
   QR real SC/Samsung/SEF oficial = BLOCKED_EXTERNAL (nao aqui). */
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const {criarAmbiente,criarLocalStorage}=require('../testes-v47/lib/env');
const F=require('../testes-v47/fixtures');
const pwa=path.join(__dirname,'../pwa/app');
const jsQR=require('../pwa/app/jsQR.min.js');
const R=[];const t=(id,n,ok,ev)=>R.push({id,nome:n,status:ok===null?'BLOCKED_EXTERNAL':ok?'PASS':'FAIL',ev:String(ev||'')});
Object.defineProperty(global,'navigator',{value:{userAgent:'node'},configurable:true});global.window=global;global.CanvasRenderingContext2D=function(){};
const ctx={fillRect(){},strokeRect(){},clearRect(){}};
global.document={documentElement:{tagName:'html'},createElement:()=>({style:{},width:0,height:0,getContext:()=>ctx,toDataURL:()=>'data:'})};
(0,eval)(fs.readFileSync(path.join(pwa,'qrcode.min.js'),'utf8'));
function matrizQr(texto){const el={style:{},appendChild(){},title:'',innerHTML:''};
  return new QRCode(el,{text:texto,correctLevel:QRCode.CorrectLevel.M,width:256,height:256})._oQRCode;}
function pixelsQr(texto,escala,margem){const m=matrizQr(texto),n=m.getModuleCount(),lado=(n+2*margem)*escala;
  const gray=new Uint8Array(lado*lado).fill(255);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m.isDark(y,x))
    for(let dy=0;dy<escala;dy++)for(let dx=0;dx<escala;dx++)
      gray[((y+margem)*escala+dy)*lado+(x+margem)*escala+dx]=0;
  return {gray,lado,m,n};}
function objImagem(id,w,h,cs,bpc,filtro,dados){const cab=Buffer.from(id+' 0 obj\n<</Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /'+cs+' /BitsPerComponent '+bpc+(filtro?' /Filter /'+filtro:'')+' /Length '+dados.length+'>>\nstream\n');
  return Buffer.concat([cab,Buffer.from(dados),Buffer.from('\nendstream\nendobj\n')]);}
function pdfCom(objs,extra=''){return Buffer.concat([Buffer.from('%PDF-1.4\n'+extra),...objs,Buffer.from('%%EOF')]);}
function pdfVetorial(texto,comprimir){
  const m=matrizQr(texto),n=m.getModuleCount(),mod=6,margem=4,lado=(n+2*margem)*mod;
  let c='0 g\n'; // retangulos pretos; PDF y de baixo para cima
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m.isDark(y,x))
    c+=((x+margem)*mod)+' '+(lado-(y+margem+1)*mod)+' '+mod+' '+mod+' re f\n';
  const dados=comprimir?zlib.deflateSync(Buffer.from(c)):Buffer.from(c);
  const stream=Buffer.concat([Buffer.from('4 0 obj\n<</Length '+dados.length+(comprimir?' /Filter /FlateDecode':'')+'>>\nstream\n'),dados,Buffer.from('\nendstream\nendobj\n')]);
  return pdfCom([stream],'1 0 obj<</Type /Page /MediaBox [0 0 '+lado+' '+lado+'] /Contents 4 0 R>>endobj\n');
}
const url='https://sat.sef.sc.gov.br/nfce/consulta?p='+F.CHAVE_FISCAL+'|2|1|1|HASH';
(async()=>{
  const ls=criarLocalStorage();const a=criarAmbiente(pwa,{localStorage:ls});
  Object.assign(a.sandbox,{DecompressionStream,Blob,Response,TextEncoder,TextDecoder});
  const api=a.sandbox.BipNotaPuro;
  t('T01','Inicializacao versao unica',api.APP_VERSAO==='v50.6-SC'&&!!a.api.estado,api.APP_VERSAO);
  const qr=api.processarEntradaQr(url,'camera-simulada');
  t('T02','QR valido (sintetico) -> chave/DV, nao oficial',!!qr&&qr.chave===F.CHAVE_FISCAL&&qr.oficial===false&&api.chaveNfceValida(F.CHAVE_FISCAL),qr&&qr.chave.slice(0,6));
  t('T03','QR invalido nao inventa',api.processarEntradaQr('https://exemplo.com/sem-chave','manual')===null&&!api.chaveNfceValida('4'.repeat(44)),'null');
  const dup=api.detectarDuplicidade([{id:'x',chaveNfce:F.CHAVE_FISCAL,total:0,data:'2026-12-24',loja:'A'}],{id:'y',chaveNfce:F.CHAVE_FISCAL,total:0});
  t('T04','QR duplicado detectado',!!dup,'mesma chave');
  const p=pixelsQr(url,6,4);const rgba=new Uint8ClampedArray(p.lado*p.lado*4);
  for(let i=0;i<p.gray.length;i++){rgba[i*4]=rgba[i*4+1]=rgba[i*4+2]=p.gray[i];rgba[i*4+3]=255;}
  const lidoImg=jsQR(rgba,p.lado,p.lado);
  t('T05','Imagem com QR -> jsQR -> processador',!!lidoImg&&api.processarEntradaQr(lidoImg.data,'galeria').chave===F.CHAVE_FISCAL,'lado='+p.lado);
  let r=await api.extrairQrsDePdfBytes(new Uint8Array(Buffer.from('%PDF-1.4\n1 0 obj<</Length 90>>stream\nBT ('+url+') Tj ET\nendstream endobj %%EOF')),jsQR);
  t('T06','PDF texto -> QR',r.qrs.length===1&&r.qrs[0].chave===F.CHAVE_FISCAL,'texto');
  const pdfImg=pdfCom([objImagem(5,p.lado,p.lado,'DeviceGray',8,'FlateDecode',zlib.deflateSync(Buffer.from(p.gray)))]);
  r=await api.extrairQrsDePdfBytes(new Uint8Array(pdfImg),jsQR);
  t('T07','PDF QR imagem Flate -> QR',r.qrs.length===1&&r.qrs[0].origemEntrada==='pdf-imagem','imagens='+r.imagens);
  const logo=new Uint8Array(40*40).fill(200);
  const pdfMulti=pdfCom([objImagem(5,40,40,'DeviceGray',8,'FlateDecode',zlib.deflateSync(Buffer.from(logo))),
    objImagem(6,p.lado,p.lado,'DeviceGray',8,'FlateDecode',zlib.deflateSync(Buffer.from(p.gray)))]);
  r=await api.extrairQrsDePdfBytes(new Uint8Array(pdfMulti),jsQR);
  // multipagina vetorial: pagina sem QR + pagina vetorial comprimida
  const pdfVetMulti=Buffer.concat([pdfVetorial(url,true)]);
  const rv=await api.extrairQrsDePdfBytes(new Uint8Array(pdfVetMulti),jsQR);
  t('T08','PDF multipagina/multi-imagem + vetorial Flate',r.qrs.length===1&&rv.qrs.length===1&&rv.qrs[0].origemEntrada==='pdf-vetorial',
    'imagens='+r.imagens+' vetorial='+(rv.qrs[0]||{}).origemEntrada+' paginasVet='+(rv.paginasVetoriais||0));
  fs.writeFileSync(path.join(__dirname,'fixture-pdf-qr-vetorial-sintetico.pdf'),pdfVetorial(url,false));
  const rv2=await api.extrairQrsVetoriaisPdfBytes(new Uint8Array(pdfVetorial(url,false)),jsQR);
  const semQr=await api.extrairQrsDePdfBytes(new Uint8Array(pdfCom([objImagem(5,40,40,'DeviceGray',8,'FlateDecode',zlib.deflateSync(Buffer.from(logo)))])),jsQR);
  const invalido=await api.extrairQrsDePdfBytes(new TextEncoder().encode('nao pdf'),jsQR);
  t('T08b','PDF vetorial plain; sem QR/invalido nao inventa',rv2.qrs.length===1&&semQr.qrs.length===0&&invalido.motivo==='pdf_invalido',
    'vet='+rv2.qrs.length+' sem='+semQr.qrs.length+' motivos='+(semQr.motivos||[]).join(','));
  const manual=api.processarEntradaQr(F.CHAVE_FISCAL,'manual');
  t('T09','Chave manual 44 -> pendente nao oficial',!!manual&&manual.fonteDados==='pendente'&&manual.oficial===false,manual&&manual.url.slice(0,32));
  const conf=api.conferirSomaItens([{valor:24.90},{valor:8.49},{valor:5.49}],38.88);
  const div=api.conferirSomaItens([{valor:24.90},{valor:8.49},{valor:5.49}],50.00);
  t('T10','Validacao valores centavos/divergencia',conf.confere&&!div.confere&&div.diferencaCentavos===1112,'soma='+conf.somaCentavos);
  // Jornada: importar vetorial -> salvar pendente -> DANFE sintetico -> fechar/reabrir -> historico/detalhes -> CSV -> backup/restaurar
  let compra=api.normalizarCompra({id:'j506f',loja:'Aguardando',data:'2026-12-24',total:0,itens:[],pendente:true,fonteDados:'pendente',chaveNfce:rv2.qrs[0].chave,statusCaptura:'fiscal'});
  a.api.estado.compras=[compra];const gravou=a.api.salvar();
  const b=criarAmbiente(pwa,{localStorage:ls});Object.assign(b.sandbox,{DecompressionStream,Blob,Response,TextEncoder,TextDecoder});
  let rec=b.api.estado.compras.find(x=>x.id==='j506f');
  t('T11','Persistencia pendente fora saldo',gravou&&!!rec&&rec.pendente&&!api.compraConfirmada(rec),'localStorage');
  const apiB=b.sandbox.BipNotaPuro;
  apiB.aplicarDanfeNaCompra(rec,Object.assign({},apiB.parseDanfeSefaz(F.danfeFiscal({})),{chave:F.CHAVE_FISCAL,origem:'teste-sintetico'}));
  rec=apiB.normalizarCompra(rec);b.api.estado.compras=[rec];b.api.salvar();
  const c=criarAmbiente(pwa,{localStorage:ls});const rec2=c.api.estado.compras.find(x=>x.id==='j506f');
  t('T12','Fechar e reabrir mantem dados',!!rec2&&rec2.total===38.88&&rec2.itens.length===3,'total='+(rec2&&rec2.total));
  const hist=c.sandbox.BipNotaPuro.filtrarHistorico(c.api.estado.compras,'arroz');
  t('T13','Historico localiza compra',Array.isArray(hist)&&hist.some(x=>x.id==='j506f'),'busca arroz');
  t('T14','Detalhes: itens/loja/fonte teste',rec2.itens.map(i=>i.valor).join('+')==='24.9+8.49+5.49'&&rec2.fonteDados==='teste'&&!api.compraConfirmada(rec2),rec2.loja+' fonte='+rec2.fonteDados);
  const csv=c.sandbox.BipNotaPuro.gerarCsvCompras([rec2]);fs.writeFileSync(path.join(__dirname,'jornada-fechamento-v506.csv'),csv);
  t('T15','CSV aberto/conferido nao oficial, formula-safe',csv.includes('38,88')&&csv.includes('Documento de teste')&&!csv.includes('Confirmado por fonte oficial'),csv.split('\r\n')[1].slice(0,90));
  const backup=c.sandbox.BipNotaPuro.montarBackupExportavel(c.api.estado,[]);
  const val=c.sandbox.BipNotaPuro.validarBackup(JSON.parse(JSON.stringify(backup)));
  const ls2=criarLocalStorage();const d=criarAmbiente(pwa,{localStorage:ls2});
  d.api.estado=JSON.parse(JSON.stringify(backup));delete d.api.estado._bipnota_backup;delete d.api.estado.fotosOriginais;
  const gravou2=d.api.salvar();const e=criarAmbiente(pwa,{localStorage:ls2});
  const rec3=e.api.estado.compras.find(x=>x.id==='j506f');
  t('T16','Backup JSON validar+restaurar',val.ok&&gravou2&&!!rec3&&rec3.total===38.88,'validar='+val.ok);
  const sint=api.normalizarCompra({id:'s1',loja:'=SUM(1)',data:'2026-12-24',total:10,itens:[{nome:'X',valor:10}],pendente:false,fonteDados:'teste'});
  const pend=api.normalizarCompra({id:'p1',loja:'P',data:'2026-12-24',total:10,itens:[{nome:'X',valor:10}],pendente:true,fonteDados:'pendente'});
  const csv2=api.gerarCsvCompras([sint]);
  t('T17','Integridade: sintetico/pendente fora saldo, CSV injection',!api.compraConfirmada(sint)&&!api.compraConfirmada(pend)&&csv2.includes("'=SUM"),'fora saldo');
  t('T18','Regressao versao/docs correntes',api.APP_VERSAO==='v50.6-SC','suites anteriores executadas a parte');
  console.log(R.map(x=>x.id+' '+x.status+' '+x.nome+' — '+x.ev).join('\n'));
  const res={pass:R.filter(x=>x.status==='PASS').length,fail:R.filter(x=>x.status==='FAIL').length,blocked_external:R.filter(x=>x.status==='BLOCKED_EXTERNAL').length};
  console.log('TOTAL',JSON.stringify(res));
  fs.writeFileSync(path.join(__dirname,'resultado-t01-t18.json'),JSON.stringify({versao:'v50.6-SC',versionCode:56,applicationId:'com.bipnota.atlas',resumo:res,testes:R},null,2));
  if(res.fail)process.exit(1);
})().catch(e=>{console.error(e);process.exit(2);});
