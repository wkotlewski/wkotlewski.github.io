const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,AlignmentType,LevelFormat,BorderStyle,HeadingLevel}=require('docx');
const F="Arial";
const P=(text,o={})=>new Paragraph({spacing:{after:o.after??40},children:[new TextRun({text,bold:o.bold,font:F,size:o.size??21})]});
const H=(t)=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:t,font:F})],border:{bottom:{style:BorderStyle.SINGLE,size:6,color:"808080",space:2}}});
const B=(t)=>new Paragraph({numbering:{reference:"b",level:0},spacing:{after:40},children:[new TextRun({text:t,font:F,size:21})]});
const job=(title,line,bullets=[])=>[
  new Paragraph({spacing:{before:160,after:0},keepNext:true,children:[new TextRun({text:title,bold:true,font:F,size:22})]}),
  new Paragraph({spacing:{after:60},keepNext:bullets.length>0,children:[new TextRun({text:line,font:F,size:21})]}),
  ...bullets.map(B)];
const kids=[
  new Paragraph({spacing:{after:40},children:[new TextRun({text:"Whitney Kotlewski, PhD",bold:true,font:F,size:32})]}),
  P("Product Executive | Enterprise Platforms, AI & Data",{bold:true}),
  P("Southern California | +1 (909) 268-5698 | wkotlewski3@gmail.com"),
  P("linkedin.com/in/whitney-k-phd | wkotlewski.github.io | github.com/wkotlewski",{after:80}),
  H("SUMMARY"),
  P("Product executive with 17+ years across experience design, research, and product leadership. Over the last 6 years as a leader, brought enterprise AI, data, and developer platforms to market at companies with $1.4B+ in combined annual revenue.",{after:80}),
  H("SKILLS"),
  P("Portfolio strategy, Pricing and packaging, Go-to-market, Platform roadmaps, Developer APIs and SDKs, AI workflows, AI strategy, Enterprise platforms, Product management, Product design, User research, Design systems, Organizational leadership, Hiring and budgeting, GIS",{after:80}),
  H("EXPERIENCE"),
  ...job("Vice President of Product","Slingshot Aerospace | Windsor, CO | 04/2024 - Present",[
    "Brought in to build and lead Product Design and Research, then expanded into product leadership and partnerships, overseeing product management and front-end design technology.",
    "Own enterprise portfolio strategy, roadmaps, pricing, and packaging, reporting to the CTO.",
    "Launched Slingshot Portal in 2 months, unifying commercial and government workflows. Its user base grew 3x in four months after general availability.",
    "Scaled the product organization ~6x in the U.S. and U.K., spanning product management, strategy, design, research, customer experience, partnerships, and data.",
    "Established biweekly releases with Engineering. Shipped sensor-network metrics for operators and API health metrics for developers.",
    "Led experience design for TALOS AI training and wargaming (U.S. Space Force and Army) and the Office of Space Commerce's net-new Space Traffic Coordination front end, during a tenure with $230M+ in capital raised and government contract awards.",
    "Built Product Superbase, an AI knowledge base linking 25,000+ research, sales, market, and usage sources to roadmap decisions.",
    "Established shared product and marketing design systems with ~240 tokens and 1,200+ reusable components."]),
  ...job("Director of Product Design (Platform and Services)","Matterport | Sunnyvale, CA | 04/2021 - 10/2023",[
    "Set design direction for 8 platform experiences across web, marketplace, commerce, cloud, enterprise workflows, APIs, and SDKs as post-IPO revenue grew from ~$111M to ~$158M.",
    "Scaled Design 8x and helped grow the broader org ~3x through hiring, budgeting, and org planning.",
    "Integrated AI/ML into 3D digital twin workflows and partnered with Marketing on customer journeys, positioning, and launches."]),
  ...job("Head of Experience Innovation and Special Programs","Esri | Redlands, CA | 10/2014 - 04/2021",[
    "Brought in as Design Lead and Senior UX Architect, then expanded to lead Experience Innovation and Special Programs.",
    "Led a 5-person design team and experience design initiatives across geospatial analytics, drone mapping, navigation, and developer APIs and SDKs as revenue grew from ~$1.1B to $1.3B+.",
    "Served as experience architect and design lead for ArcGIS Insights, bringing spatial analysis and visualization to the web.",
    "Co-founded and directed Black Girls MAPP (02/2019 - 05/2021), a 150+ person civic tech initiative that delivered 59 apps and 10 civic products; 2021 AAG Diversity and Inclusion Award."]),
  ...job("Adjunct Professor","Claremont Graduate University | Claremont, CA | 08/2024 - Present",[
    "Founded and co-teach the Design for Good Incubator, where student teams use user-centered design to build solutions for the UN Sustainable Development Goals, from ideation and prototyping to IP strategy and investor pitch."]),
  ...job("Executive Design Advisor and Advisory Board Member","Sonara | Remote | 07/2022 - 10/2023",[
    "Advised the CEO and CIO on product experience and operations, contributing to ~80x growth in subscription purchases (from ~50 to ~4,000).",
    "Helped attract design talent and connected the company with design agencies.",
    "Sonara was acquired by BOLD in 2024."]),
  ...job("Customer Experience Lead and Research Consultant","Pacific Life | Newport Beach, CA | 02/2014 - 10/2014",[
    "Led customer experience research and consulted on improving processes and software experiences for insurance customers."]),
  ...job("UX Design Lead, Instructor, and Researcher","Indiana University-Purdue University Indianapolis (IUPUI) | Indianapolis, IN | 07/2010 - 07/2013",[
    "Led experience design projects, taught students, and conducted research in a university setting."]),
  ...job("Media, Web, and Print Designer","Freelance | Southern California | 04/2009 - 07/2013",[
    "Designed websites, digital media, and print materials for clients including City of Upland Planning, SaiTech Inc., and South Coast AQMD."]),
  H("EDUCATION"),
  ...job("Claremont Graduate University | Claremont, CA","Doctor of Philosophy (PhD), Information Systems and Technology | 07/2017 - 07/2024",["Research in AI and data visualization."]),
  ...job("Indiana University-Purdue University Indianapolis (IUPUI) | Indianapolis, IN","Master of Science (MS), Informatics | 08/2010 - 07/2013"),
  ...job("Rensselaer Polytechnic Institute | Troy, NY","Master of Science (MS), Human-Computer Interaction | 08/2009 - 07/2010"),
  ...job("Rensselaer Polytechnic Institute | Troy, NY","Bachelor of Science (BS), Electronic Media, Arts and Communications | 08/2005 - 07/2010"),
];
const doc=new Document({creator:"Whitney Kotlewski",title:"Whitney Kotlewski Resume",
  styles:{default:{document:{run:{font:F,size:21}}},paragraphStyles:[{id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:24,bold:true},paragraph:{spacing:{before:200,after:80},keepNext:true}}]},
  numbering:{config:[{reference:"b",levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:240}}}}]}]},
  sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1008,bottom:1008,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(process.argv[2],b);console.log('ok')});
