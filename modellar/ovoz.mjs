import { Gapiring } from 'gapiring';import { Mp3Encoder } from '@breezystack/lamejs';import fs from 'fs';
const L={ yaqin:[["Ko'zingga qara!",'angry'],["Hoy, sekinroq hayda!",'irritated'],["Yo'lga qarab yursang-chi!",'irritated'],["Ehtiyot bo'ling, odam bor bu yerda!",'worried'],["Voy, qo'rqitib yubording-ku!",'worried'],["Sekin hayda, bu yerda bolalar yuradi!",'worried'],["Piyodaga yo'l bersang bo'lmaydimi?",'irritated']],
 qizil:[["Qizil yondi-ku, to'xtash kerak edi!",'irritated'],["Svetoforga qarab yur, uka!",'irritated']],
 yolovchi:[["Sekinroq haydang, shoshmayapman.",'worried'],["Voy, ehtiyot bo'ling!",'worried']],
 yiqil:[["Voy, oyog'im!",'upset'],["Nima qilyapsan, ko'rmadingmi meni?",'angry'],["Voy-voy, qara, urib yubording-ku!",'upset']],
 urdi:[["Mashinamni urding-ku!",'angry'],["Haydashni kim o'rgatgan senga?",'irritated'],["Endi buni kim tuzatib beradi?",'upset'],["Masofa saqlash kerak edi!",'irritated']],
 signal:[["Xo'p, xo'p, o'tib bo'ldim.",'calm'],["Signal chalma, eshitdim!",'irritated']],
 salom:[["Assalomu alaykum!",'friendly'],["Yaxshimisiz, ishlar joyidami?",'friendly'],["Bugun havo juda yaxshi-da!",'joking'],["Salom, qayerga ketyapsiz?",'curious']],
 chiqdi:[["Assalomu alaykum, ketdik!",'friendly'],["Haydang, shoshib turibman.",'hurried']],
 tushdi:[["Rahmat, baraka toping!",'grateful'],["Katta rahmat, yo'lingiz oq bo'lsin!",'grateful']],
 ypx:[["To'xtang! Chetga torting!",'angry'],["Mashinani to'xtating, YPX!",'angry'],["Hoziroq to'xta, qochib qutulolmaysan!",'angry'],["Orqangizdamiz, to'xtang!",'irritated']],
 hujjat:[["Assalomu alaykum. Hujjatlaringizni ko'rsating.",'calm'],["Qoidani buzdingiz, bayonnoma tuzamiz.",'calm']],
 ushla:[["Qo'lga tushding! Yur, bo'limga ketdik.",'irritated']],
 oqyol:[["Boshqa buzmang. Oq yo'l!",'calm']],
 qoch:[["Voy, qochinglar!",'worried'],["YPXni chaqiringlar!",'worried'],["Bu nima qilyapti o'zi?",'worried']],
 urish:[["Hoy, itarma!",'irritated'],["Ehtiyot bo'l, uka!",'irritated']],
 yur:[["Yursang-chi, nega turib qolding?",'irritated'],["Yo'lni bo'shat, uka!",'irritated']] };
const model=process.argv[2]||'edge',t=await Gapiring.load({model,onProgress:()=>{}});fs.mkdirSync(model,{recursive:true});const OLD=fs.existsSync(model+'/ovoz.json')?JSON.parse(fs.readFileSync(model+'/ovoz.json')):{};const j={};let b=0;
for(const k in L)for(const v of ['m1','f1'])for(let i=0;i<L[k].length;i++){let [x,m]=L[k][i];if(v==='f1'&&/uka/.test(x))continue;const F=k+'_'+v[0]+i;if(fs.existsSync(`${model}/${F}.mp3`)){const o=OLD[k]?.find(q=>q[0]===F);if(o){(j[k]??=[]).push(o);continue;}}const p=await t.speak(x,{voice:v,role:'emotional',manner:m});let a=p.audio||p;
 let mx=0;for(const s of a)mx=Math.max(mx,Math.abs(s));let s0=0,s1=a.length-1;while(s0<s1&&Math.abs(a[s0])<mx*.03)s0++;while(s1>s0&&Math.abs(a[s1])<mx*.02)s1--;s0=Math.max(0,s0-600);s1=Math.min(a.length,s1+1800);const g=.92/mx,q=new Int16Array(s1-s0);for(let n=0;n<q.length;n++)q[n]=a[s0+n]*g*32767;
 const e=new Mp3Encoder(1,24000,48),o=[];for(let n=0;n<q.length;n+=1152)o.push(Buffer.from(e.encodeBuffer(q.subarray(n,n+1152))));o.push(Buffer.from(e.flush()));const f=k+'_'+v[0]+i,B=Buffer.concat(o);fs.writeFileSync(`${model}/${f}.mp3`,B);b+=B.length;(j[k]??=[]).push([f,x,v[0],+(q.length/24000).toFixed(1)]);console.log(f,(q.length/24000).toFixed(1),x);}
fs.writeFileSync(model+'/ovoz.json',JSON.stringify(j));console.log('MB',b/1e6);process.exit(0);
