import {start} from './lib.mjs';const b=await start({port:9395});await b.go('?auto');await b.ready();
await b.ev(`D33.pauseIt(true);D33.setQ(3);D33.hour(11);D33.setWx('clear',true);D33.sit(D33.own())`);
await b.ev(`(()=>{const D=D33,s=D.city.segs.find(s=>s.r.k===1&&s.l>60),y=Math.atan2(s.ux,s.uz),X=s.x+s.ux*30,Z=s.z+s.uz*30;const c=D.P.car;D.TR.cars.splice(0,99,c);D.tele(X,Z,y);window.F=(a,d,h)=>D.free(X+Math.sin(y+a)*d,h,Z+Math.cos(y+a)*d,X,1.2,Z);})()`);
let i=0;for(const a of ['.9,3.6,1.6','3.14,4.5,1.8']){await b.ev(`F(${a})`);await b.shot('q'+i++);}
await b.ev(`D33.cam(0);for(let i=0;i<60;i++){D33.step(1/30);D33.camera(1/30);}D33.draw()`);await b.shot('q2');
console.log(await b.ev('JSON.stringify([D33.P.look,D33.P.car.drv&&{x:D33.P.car.drv.x-D33.P.car.x,z:D33.P.car.drv.z-D33.P.car.z,y:D33.P.car.drv.y},D33.P.car.yaw])'));
console.log(await b.ev('document.querySelector("#mini").width'));b.stop();
