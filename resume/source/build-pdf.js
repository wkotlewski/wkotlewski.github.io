const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2]);
await p.pdf({path:process.argv[3],format:'Letter',printBackground:true,preferCSSPageSize:true,tagged:true,outline:false});await b.close();})();
