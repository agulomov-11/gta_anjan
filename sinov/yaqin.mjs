import {start} from './lib.mjs';const b=await start({port:9393});await b.go('?auto');await b.ready();
await b.ev(`D33.pauseIt(true);D33.setQ(3);D33.hour(11);D33.setWx('clear',true);D33.sit(D33.own())`);
let i=0;for(const t of ['damas','cobalt','tiko','bus']){await b.ev(`(()=>{const D=D33,s=D.city.segs.find(s=>s.r.k===1&&s.l>60),y=Math.atan2(s.ux,s.uz),X=s.x+s.ux*30,Z=s.z+s.uz*30;const c=D.P.car;D.TR.cars.splice(0,99,c);D.tele(X-s.ux*40,Z-s.uz*40,y);D.stepN;const o=D.TR.makeCar('${t}',X,Z,y,{npc:true,stop:99,color:'#c9ccd0'});o.look=D.P.look;D.TR.cars.push(o);window.F=(a,d,h)=>D.free(X+Math.sin(y+a)*d,h,Z+Math.cos(y+a)*d,X,.8,Z);})()`);for(const a of ['.5,5.5,1.7','2.7,5.5,1.7']){await b.ev(`F(${a})`);await b.shot('y'+i++);}}
console.log(b.log.slice(0,4).join('\n')||'ok');b.stop();
