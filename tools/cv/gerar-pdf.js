const { chromium } = require('playwright');
(async()=>{const [src,out,png]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:2});
await p.goto('file://'+src,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log('font ok',await p.evaluate(()=>document.fonts.check('600 12px "Bricolage Grotesque"')),'height px',await p.evaluate(()=>document.querySelector('.page').scrollHeight));
await p.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true});
await p.screenshot({path:png,fullPage:true});await b.close();})();
