// Daraxt barglari: tagidan, yonidan, quyoshga qarshi. node sinov/barg.mjs PORT NOM
import {start} from './lib.mjs';const n=process.argv[3],b=await start({port:+process.argv[2],w:800,h:450});await b.go('?auto');await b.ready();
await b.ev(`(()=>{const D=D33,p=D.place.ozbegim;D.YP.Y.off=true;D.setQ(2);D.S.set.q='2';D.setWx('clear',true);D.tele(p.x,p.z,p.yaw);})()`);await b.ms(2500);let i=0;
for(const [h,x,y,z,X,Y,Z] of [[8.5,-66,2.6,-1066,-56,3,-1052],[12,-66,2.6,-1066,-56,3,-1052],[12,-60,1.7,-1056,-61,7,-1052],[17,-66,2.6,-1066,-76,4,-1085],[12,-72,5,-1075,-90,3,-1100],[22,-66,2.6,-1066,-56,3,-1052]]){await b.ev(`D33.pauseIt(true);D33.hour(${h});D33.free(${x},${y},${z},${X},${Y},${Z})`);await b.ms(150);
if(i<2||i===3)console.log(h,await b.ev(`(()=>{const g=document.querySelector('#c').getContext('webgl2');D33.draw&&D33.free(${x},${y},${z},${X},${Y},${Z});const w=g.drawingBufferWidth,H=g.drawingBufferHeight,p=new Uint8Array(w*H*4);g.readPixels(0,0,w,H,g.RGBA,g.UNSIGNED_BYTE,p);let q=0;for(let i=0;i<p.length;i+=4)if(p[i]+p[i+1]+p[i+2]<75)q++;return 'juda qora piksel '+(100*q/w/H).toFixed(1)+'%';})()`));await b.shot('bg'+n+i++);}
console.log(b.log.slice(0,3).join('\n'));b.stop();
