const {chromium}=require('playwright');
// Usage: node build-pdf.js <html> <pdf> [footer text]
// With footer text, each page gets a footer: "<footer text> | Page X of Y".
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2]);
const footer=process.argv[4];
const opts={path:process.argv[3],format:'Letter',printBackground:true,preferCSSPageSize:true,tagged:true,outline:false};
if(footer){
  opts.displayHeaderFooter=true;
  opts.headerTemplate='<span></span>';
  opts.footerTemplate='<div style="width:100%;font-family:Arial,sans-serif;font-size:8px;color:#666;padding:0 0.8in;display:flex;justify-content:space-between"><span>'+footer+'</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>';
}
await p.pdf(opts);await b.close();})();
