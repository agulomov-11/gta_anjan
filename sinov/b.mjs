import {start} from './lib.mjs';const b=await start();await b.go('?auto');await b.ready();await b.ms(4000);await b.shot('b0');console.log('fps',await b.ev('D33.perf.fps'));
await b.ev('D33.pauseIt(true)');
const lm=async(id,n,dist,h,off=0)=>{await b.ev(`(()=>{const m=D33.city.marks.find(m=>m.id==='${id}');const a=m.f+${off},R=Math.max(m.w,m.d)/2+${dist};D33.tele(m.x+Math.cos(a)*R,m.z+Math.sin(a)*R);D33.frame();const T=D33;D33.view=[m.x+Math.cos(a)*R,${h},m.z+Math.sin(a)*R,m.x,8,m.z];})()`);await b.ev(`D33.free(...D33.view)`);await b.shot(n);};
for(const[i,n]of[['ozbegim','l1'],['hokimiyat','l2'],['teatr','l3'],['vokzal','l4'],['jome','l5'],['devonaboy','l6'],['adu','l7'],['hamkor','l8'],['shahar','l9']])await lm(i,n,48,7,.35);
console.log(b.log.slice(0,8).join('\n'));b.stop();
