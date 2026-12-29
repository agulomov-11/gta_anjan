import {start} from './lib.mjs';const b=await start({port:9396,touch:true,w:844,h:390});await b.go('?auto&touch');console.log(await b.ready());let i=0;
for(const t of ['shop','fit','gar','set']){await b.ev(`document.querySelector('#menub').click()`);await b.ev(`document.querySelector('[data-tab=${t}]').click()`);await b.ms(500);if(t==='set')await b.ev('document.querySelector("#pane").scrollTop=9999');await b.shot('n'+i++);await b.ev(`document.querySelector('#menub').click()`);}
console.log(b.log.join('\n')||'xato yoq');b.stop();
