// VER 7: piyoda harakat, suzish, devordan oshish, sakrab tushish. node sinov/v7.mjs
import {start} from './lib.mjs';const b=await start({port:9381});await b.go('?auto');await b.ready();const E=b.ev,ok=(n,v,x='')=>console.log(v?'OK  ':'XATO',n,x??'');
await E(`D33.YP.Y.off=true;D33.setQ(2);D33.S.set.q='2';D33.hour(12);D33.setWx('clear',true);D33.tele(D33.place.teatr.x,D33.place.teatr.z)`);await b.ms(1500);
const v=async(k,ms)=>{for(const q of k)await b.key(q,1,'x');await b.ms(ms);const r=await E('[D33.P.v,D33.P.x,D33.P.z,D33.P.kuch]');return r;},q=async k=>{for(const x of k)await b.key(x,0,'x');await b.ms(350);};
let r=await v(['KeyW'],900);ok("yo'rtish ~4.1",r[0]>3.4&&r[0]<4.4,r[0]?.toFixed(2));await b.shot('v7_yort');await q(['KeyW']);
r=await v(['KeyW','ShiftLeft'],1100);ok('chopish ~7.2',r[0]>6&&r[0]<7.5,r[0]?.toFixed(2));await b.shot('v7_chop');await q(['KeyW','ShiftLeft']);
r=await v(['KeyW','AltLeft'],900);ok('sekin ~1.7',r[0]>1.3&&r[0]<1.9,r[0]?.toFixed(2));await q(['KeyW','AltLeft']);
await v(['KeyC'],80);await q(['KeyC']);ok("o'tirdi",await E('D33.P.och'));await b.shot('v7_och');r=await v(['KeyW'],700);ok('otirib yurish',r[0]>1&&r[0]<1.7,r[0]?.toFixed(2));await b.shot('v7_ochy');await q(['KeyW']);await v(['KeyC'],80);await q(['KeyC']);
// suv
const s=await E(`(()=>{let b=null,bd=1e9;for(const [w,p] of D33.city.rivers)if(w>=6)for(let i=1;i<p.length;i++){const x=(p[i][0]+p[i-1][0])/2,z=(p[i][1]+p[i-1][1])/2,d=Math.hypot(x-D33.P.x,z-D33.P.z);if(d<bd&&!D33.roadAt(x,z,22)){bd=d;b=[x,z,w,p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]];}}return b&&[...b,bd];})()`);console.log('suv',s);
if(s){await E(`D33.tele(${s[0]},${s[1]},${Math.atan2(s[3],s[4])})`);await b.ms(3500);await E(`D33.tele(${s[0]},${s[1]},${Math.atan2(s[3],s[4])})`);await b.ms(500);ok('suvda',await E('D33.P.suz'));await b.shot('v7_suzt');r=await v(['KeyW'],900);ok('suzish',r[0]>.9&&r[0]<1.6,r[0]?.toFixed(2));await b.shot('v7_suz');await q(['KeyW']);
await E('D33.sit(D33.own()||D33.TR.cars[0])');await E(`D33.tele(${s[0]},${s[1]},${Math.atan2(s[3],s[4])})`);await b.ms(900);await b.shot('v7_chok');await b.ms(2500);ok("mashina cho'kdi, odam chiqdi",await E('!D33.P.car&&D33.P.suz'));}
// devor
const d=await E(`(()=>{D33.tele(D33.place.jome.x+260,D33.place.jome.z+160);return 1})()`);await b.ms(3500);
const w=await E(`(()=>{const P=D33.P;for(let R=5;R<140;R+=4)for(let a=0;a<6.28;a+=.3){const x=P.x+Math.sin(a)*R,z=P.z+Math.cos(a)*R;let f=null;D33.W.wallsAt(x,z,w=>{if(w[4]<1.8||w[4]>2.7||f)return;const dx=w[2]-w[0],dz=w[3]-w[1],l=Math.hypot(dx,dz);if(l<5)return;const mx=(w[0]+w[2])/2,mz=(w[1]+w[3])/2;for(const s of [1,-1]){const nx=dz/l*s,nz=-dx/l*s;const o=[P.x,P.z,P.yaw];P.x=mx-nx*.6;P.z=mz-nz*.6;P.yaw=Math.atan2(nx,nz);const j=D33.HR.oshJoy();if(j&&!D33.roadAt(P.x,P.z,-1)){f=[P.x,P.z,P.yaw,w[4]];}[P.x,P.z,P.yaw]=o;if(f)return;}});if(f)return f;}return null})()`);console.log('devor',w);
if(w){await E(`D33.tele(${w[0]},${w[1]},${w[2]})`);await b.ms(600);await b.key('Space',1,' ');await b.ms(450);await b.key('Space',0,' ');ok('oshyapti',await E('!!D33.P.osh'));await b.shot('v7_osh');await b.ms(1600);const e=await E('[D33.P.x,D33.P.z,!!D33.P.osh]');ok("devordan o'tdi",!e[2]&&(e[0]-w[0])*Math.sin(w[2])+(e[1]-w[1])*Math.cos(w[2])>.7);}
// mashinadan sakrash
await E(`(()=>{const n=D33.nearRoad(D33.place.teatr.x,D33.place.teatr.z).s;D33.tele(n.x+n.ux*5,n.z+n.uz*5,Math.atan2(n.ux,n.uz));const c=D33.TR.cars.find(c=>!c.fiz);D33.sit(c);D33.tele(n.x+n.ux*5,n.z+n.uz*5,Math.atan2(n.ux,n.uz));c.vx=n.ux*11;c.vz=n.uz*11;c.v=11;c.gear='D';})()`);await b.ms(150);const hp=await E('D33.P.hp');await b.key('KeyF',1,'f');await b.key('KeyF',0,'f');await b.ms(250);ok('sakrab tushdi',await E('!D33.P.car&&D33.P.fall>0'),`hp ${hp} -> ${await E('D33.P.hp')}`);await b.shot('v7_sakrab');
await b.ms(3500);await b.key('KeyV',1,'v');await b.key('KeyV',0,'v');await b.ms(300);await b.shot('v7_bir');await b.key('KeyV',1,'v');await b.key('KeyV',0,'v');
// portlash
await E(`(()=>{const P=D33.P,c=D33.TR.cars.find(c=>c.npc&&!c.fiz);c.x=P.x+Math.sin(D33.look.y)*14;c.z=P.z+Math.cos(D33.look.y)*14;c.npc=false;c.parked=true;c.v=0;c.dmg=100;c.yon=1.2;})()`);await b.ms(900);await b.shot('v7_yon');await b.ms(550);await b.shot('v7_port');ok('portladi',await E('D33.TR.cars.some(c=>c.kuy)'));
console.log(b.log.slice(0,8).join('\n'));b.stop();
