// O'z mashinasi pachoq bo'lsa, qo'shni bir xil mashinalar ham pachoq chiziladimi (surat). node sinov/pachoq2.mjs PORT
import {start} from './lib.mjs';const b=await start({port:+process.argv[2],w:1000,h:450});await b.go('?auto');await b.ready();const E=b.ev;await b.ms(2500);
await E(`(()=>{const D=D33;D.pauseIt(true);D.YP.Y.off=true;D.hour(11);D.setWx('clear',true);const p=D.place.jome;D.tele(p.x,p.z,p.yaw);D.TR.cars.length=0;D.TR.people.length=0;const T=['damas','damas','lacetti','lacetti','cobalt','spark','nexia3','onix'];T.forEach((t,i)=>{const c=D.TR.makeCar(t,p.x-11+i*3,p.z,0,{color:'#f2f2f0'});if(window.__e&&0)c.ez=1;D.TR.cars.push(c);});window.K0=p;})()`);
const f=async n=>{await E(`D33.free(K0.x,3.4,K0.z+13,K0.x,.8,K0.z)`);await b.ms(200);await b.shot(n);};await f('pq0');await E(`D33.TR.cars[0].ez=[1,.6,.6,.6];D33.TR.cars[2].ez=[1,.6,.6,.6]`);await f('pq1');
await E(`D33.free(K0.x,3.4,K0.z-14,K0.x,.8,K0.z)`);await b.ms(200);await b.shot('pq2');
await E(`(()=>{const D=D33;D.TR.cars[0].ez=null;D.TR.cars[2].ez=null;D.TR.cars.reverse();})()`);await f('pq3');console.log(b.log.slice(0,3).join('\n')||'xato yoq');b.stop();
