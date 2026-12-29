// Shahar ko'rinishi: haydash joylari va tezlik
import {start} from './lib.mjs';const b=await start({port:9394});await b.go('?auto');await b.ready();await b.ev(`D33.pauseIt(true);D33.setQ(3);D33.hour(11);D33.setWx('clear',true);D33.sit(D33.own())`);
let i=0;for(const id of ['ozbegim','bozor','vokzal','adu','jome','teatr']){await b.ev(`(()=>{const D=D33,p=D.place.${id}||Object.values(D.place)[${i}];D.tele(p.x,p.z,p.yaw);D.cam(0);D.TR.populate(D.P,30,()=>false,true);for(let i=0;i<60;i++){D.step(1/30);D.camera(1/30);}D.draw();})()`);await b.shot('s'+i++);}
await b.ev(`(()=>{const D=D33,p=D.place.ozbegim;D.tele(p.x,p.z);D.free(p.x-60,150,p.z+260,p.x,0,p.z);})()`);await b.shot('s6');
await b.ev(`(()=>{const D=D33,s=D.city.segs.filter(s=>s.r.k===3&&s.l>50)[400];D.tele(s.x+s.ux*8,s.z+s.uz*8,Math.atan2(s.ux,s.uz));for(let i=0;i<60;i++){D.step(1/30);D.camera(1/30);}D.draw();})()`);await b.shot('s7');
for(const q of [1,3]){await b.ev(`D33.setQ(${q});(()=>{const p=D33.place.bozor;D33.tele(p.x,p.z,p.yaw)})();D33.pauseIt(false)`);await b.ms(6000);console.log('sifat',q,'fps',await b.ev('D33.perf.fps.toFixed(0)+" uchburchak "+D33.info().render.triangles+" chaqiruv "+D33.info().render.calls'));await b.ev('D33.pauseIt(true)');}
console.log(await b.ev(`(()=>{let n=0,bad=0;const D=D33;for(let k=0;k<200;k++){const s=D.city.segs[(k*397)%D.city.segs.length];}for(const t of D.W.treeSolids){n++;const r=D.roadAt(t[0],t[1],0,q=>q.r.k<5);if(r)bad++;}return 'daraxt '+n+' yolda '+bad})()`));
console.log(b.log.slice(0,4).join('\n')||'xato yoq');b.stop();
