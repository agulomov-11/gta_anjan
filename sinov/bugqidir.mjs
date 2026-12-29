// Ko'p joyda haydab va yurib suratga oladi, g'ayrioddiy holatlarni sanaydi. node sinov/bugqidir.mjs PORT yo|ma
import {start} from './lib.mjs';const tur=process.argv[3],b=await start({port:+process.argv[2]});await b.go('?auto');await b.ready();
const J=['ozbegim','bozor','vokzal','teatr','jome'];let i=0;
for(const id of J){const r=await b.ev(`(async()=>{const D=D33,p=D.place['${id}'];if(!p)return 'yoq';D.hour(12);D.setWx('clear',true);${tur==='ma'?`D.tele(p.x,p.z,p.yaw);D.sit(D.own());D.tele(p.x,p.z,p.yaw);`:`if(D.P.car)D.out&&D.out();D.tele(p.x,p.z,p.yaw);`}await new Promise(r=>setTimeout(r,1200));return JSON.stringify({car:!!D.P.car,x:D.P.x,z:D.P.z});})()`);
await b.key('KeyW',1,'w');await b.ms(3000);await b.shot('bq'+tur+i++);await b.key('KeyA',1,'a');await b.ms(700);await b.key('KeyA',0,'a');await b.ms(1800);await b.key('KeyW',0,'w');await b.shot('bq'+tur+i++);
console.log(id,r,await b.ev(`JSON.stringify({x:+D33.P.x.toFixed(1),z:+D33.P.z.toFixed(1),hp:D33.P.hp,v:D33.P.car&&+(D33.P.car.v*3.6).toFixed(0)})`));}
console.log(b.log.slice(0,8).join('\n')||'xato yoq');b.stop();
