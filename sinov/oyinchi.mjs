// O'yinchi kabi haqiqiy tugmalar bilan o'ynab, suratga oladi. node sinov/oyinchi.mjs PORT [touch]
import {start} from './lib.mjs';const t=process.argv[3]==='touch',b=await start(t?{port:+process.argv[2],w:844,h:390,touch:true,dpr:2}:{port:+process.argv[2]}),n=t?'oyt':'oyk';
const key=async(c,ms)=>{const k={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',KeyF:'f',Space:' ',ShiftLeft:'Shift'}[c];await b.cmd('Input.dispatchKeyEvent',{type:'keyDown',code:c,key:k});await b.ms(ms);await b.cmd('Input.dispatchKeyEvent',{type:'keyUp',code:c,key:k});};
await b.go('');await b.ms(9000);await b.shot(n+0);console.log((await b.ev(`document.body.innerText`)).slice(0,500));
await b.go(t?'?auto&touch':'?auto');await b.ready();const st=()=>b.ev(`JSON.stringify({x:+D33.P.x.toFixed(1),z:+D33.P.z.toFixed(1),y:D33.P.y,hp:D33.P.hp,car:!!D33.P.car,v:D33.P.car&&+(D33.P.car.v*3.6).toFixed(0)})`);
await b.ms(1500);await b.shot(n+1);console.log('boshi',await st());
await key('KeyW',2500);await b.shot(n+2);console.log('yurdi',await st());
await key('KeyF',150);await b.ms(3500);await b.shot(n+3);console.log('F',await st());
await key('KeyW',5000);await b.shot(n+4);console.log('gaz',await st());await key('KeyD',900);await key('KeyW',3000);await b.shot(n+5);console.log('burildi',await st());
console.log(b.log.slice(0,8).join('\n')||'xato yoq');b.stop();
