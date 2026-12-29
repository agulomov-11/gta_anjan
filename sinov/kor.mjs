// Ko'rinish: urilish, haydash, ko'cha, salon
import {start} from './lib.mjs';const b=await start({port:9392});await b.go('?auto');console.log(await b.ready());
await b.ev(`D33.pauseIt(true);D33.setQ(3);D33.hour(11);D33.setWx('clear',true);D33.sit(D33.own())`);
await b.shot('k0');
console.log(await b.ev(`(()=>{const D=D33,r=D.nearRoadT;const c=D.P.car,s=D.city.segs.filter(s=>s.r.k===1&&s.l>60).sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z))[0];const y=Math.atan2(s.ux,s.uz),X=s.x+s.ux*10-s.uz*2.5,Z=s.z+s.uz*10+s.ux*2.5;D.TR.cars.splice(0,99,c);D.tele(X,Z,y);const o=D.TR.makeCar('nexia1',X+s.ux*22+.5,Z+s.uz*22,y+.5,{npc:true,stop:99,color:'#b3271e'});o.look=D.P.look;D.TR.cars.push(o);const q=D.TR.makeCar('k5',X+s.ux*30-1,Z+s.uz*30,y-1.2,{parked:true});D.TR.cars.push(q);D.cam(1);D.K.KeyW=1;window._o=[o,q];const v0=[o.x,o.z];let m=0;for(let i=0;i<150;i++){D.step(1/30);D.camera(1/30);m=Math.max(m,c.v);if(o.kx)break;}for(let i=0;i<5;i++){D.step(1/30);D.camera(1/30);}D.draw();return ['tezlik',m,'keyin',c.v,'surildi',Math.hypot(o.x-v0[0],o.z-v0[1]),o.kw,'shikast',c.dmg].join(' ')})()`));await b.shot('k1');
console.log(await b.ev(`(()=>{const D=D33,c=D.P.car;for(let i=0;i<45;i++){D.step(1/30);D.camera(1/30);}D.K.KeyW=0;D.draw();return [c.v,D.TR.overlap(c,_o[0])?.d,D.TR.overlap(c,_o[1])?.d].join(' ')})()`));await b.shot('k2');
const sc=async(n,id,cam,extra='')=>{await b.ev(`(()=>{const D=D33,p=D.place.${id};D.tele(p.x,p.z,p.yaw);D.cam(${cam});${extra};for(let i=0;i<240;i++){D.step(1/30);D.camera(1/30);}D.draw();})()`);await b.shot(n);};
await sc('k3','bozor',0);await sc('k4','vokzal',3);await sc('k5','bozor',2);await b.ev(`D33.toggleCar()`);await sc('k6','bozor',0);
console.log(b.log.slice(0,6).join('\n')||'xato yoq');b.stop();
