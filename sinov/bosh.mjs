import {start} from './lib.mjs';const b=await start({port:9441});await b.go('?auto');await b.ready();const E=b.ev,ok=(n,v,x='')=>console.log(v?'OK  ':'XATO',n,x);await E(`D33.YP.Y.off=true;D33.setQ(2);D33.S.set.q='2';D33.hour(11);D33.setWx('clear',true)`);
const mouse=async(t,x,y,btn='left')=>b.cmd('Input.dispatchMouseEvent',{type:t,x,y,button:t==='mouseMoved'?'none':btn,buttons:t==='mouseReleased'?0:1,clickCount:1});
const drag=async()=>{await mouse('mousePressed',600,350);for(let i=1;i<9;i++)await mouse('mouseMoved',600+i*25,350);await mouse('mouseReleased',800,350);};
// sakrash
await b.key('Space',1,' ');await b.ms(250);const y=await E('D33.P.y');await b.key('Space',0,' ');ok('sakrash',y>.2,y.toFixed(2));let yr=false;for(let i=0;i<20&&!yr;i++){await b.ms(150);yr=await E('!(D33.P.y>0)');}ok('yerga tushdi',yr);
// mashina
await E('D33.sit(D33.own())');await b.ms(300);let a=await E('D33.look.y');await drag();let c=await E('D33.look.idle');ok('mashinada sichqoncha aylantirmaydi',c>9,c.toFixed(1));ok('kursor qulflanmagan',await E('!document.pointerLockElement'));
await b.key('KeyQ',1,'q');await b.ms(700);c=await E('D33.look.y-D33.P.car.yaw');await b.shot('b_q');await b.key('KeyQ',0,'q');await b.ms(600);ok('Q yonga qaraydi',Math.abs(c)>1,c.toFixed(2));ok('qaytdi',Math.abs(await E('D33.look.y-D33.P.car.yaw'))<.3);
await b.key('KeyW',1,'w');await b.ms(3500);const v=await E('D33.P.car.v*3.6');await b.shot('b_yur');await b.key('KeyA',1,'a');await b.key('Space',1,' ');await b.ms(900);await b.shot('b_drift');await b.key('KeyA',0,'a');await b.key('Space',0,' ');await b.key('KeyW',0,'w');ok('W yuradi',v>25,v.toFixed(0));ok('fps',await E('D33.perf.fps')>30,(await E('D33.perf.fps')).toFixed(0));
// kasalxona
await E('D33.setTarget(null);D33.zarar(500,"Sinov")');await b.ms(1000);await b.shot('b_kasal');for(let i=0;i<25&&await E('document.querySelector("#qora").classList.contains("on")');i++)await b.ms(400);await b.ms(900);ok('kasalxona',await E('D33.P.hp===100&&!D33.P.car&&Math.hypot(D33.P.x-D33.place.shifo.x,D33.P.z-D33.place.shifo.z)<20'));
// uy
await E('(()=>{const u=D33.place.uy;D33.tele(u.px,u.pz);})()');await b.ms(700);const h=await E('D33.S.hour');ok('uy tugmasi',await E('!document.querySelector("#amal").hidden'));await b.shot('b_uy');await b.key('KeyE',1,'e');await b.key('KeyE',0,'e');await b.ms(4200);ok('uxladi',await E(`Math.abs((D33.S.hour-${h}+24)%24-8)<.3`));
// do'ppi
await E('(()=>{const d=D33.dopL()[0];D33.tele(d.x+3,d.z);D33.look.y=-Math.PI/2;})()');await b.ms(900);await b.shot('b_dop');await E('(()=>{const d=D33.dopL()[0];D33.tele(d.x,d.z);})()');await b.ms(400);ok("do'ppi",await E('D33.S.dop.length===1'),await E('D33.dopL().length'));
// hikoya: yaqin borsa boshlanadi, yiqilsa qayta
await E('(()=>{D33.S.hik=1;const p=D33.place.teatr;D33.tele(p.x+30,p.z);})()');await b.ms(600);await E('(()=>{const p=D33.place.teatr;D33.tele(p.px+1.5,p.pz,p.yaw);})()');await b.ms(1800);ok('hikoya boshlandi',await E('D33.mis()?.i===21'));await b.shot('b_kino');await b.ms(5200);await b.shot('b_gap');await E('D33.mis()&&(D33.mis().t=.01,D33.mis().hol=null)');
await E('D33.G.stopMission()');await E('D33.G.startMission(5);D33.mis().t=.01');await b.ms(500);ok('qayta tugmasi',await E('!document.querySelector("#qayta").hidden'));await b.key('KeyT',1,'t');await b.key('KeyT',0,'t');await b.ms(5500);ok('qayta boshlandi',await E('D33.mis()?.i===5&&!!D33.P.car'));
await E('D33.G.stopMission();document.querySelector("#menub").click()');await b.ms(300);await b.shot('b_menu');await E('document.querySelector("[data-tab=gar]").click()');await b.ms(500);await E('document.querySelector("[data-tun]").click()');await b.ms(300);ok('tuning',await E('D33.S.cars[0].tn?.[0]===1&&D33.own().tn[0]===1'));await b.shot('b_gar');
console.log(b.log.slice(0,8).join('\n')||'xato yoq');b.stop();
