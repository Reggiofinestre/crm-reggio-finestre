const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CxCGvTCn.js","./index-BLqLRoMM.js","./index-CxNoF-u0.css"])))=>i.map(i=>d[i]);
import{_ as c}from"./index-BLqLRoMM.js";const x=""+new URL("pdf.worker.min-CIqJB0yW.mjs",import.meta.url).href,d=2e5;async function h(p,u,{startPage:a=1,endPage:l=2}={}){const r=(p.match(/\.([a-z0-9]+)$/i)||[])[1]?.toLowerCase()||"",i=await u.arrayBuffer();let e="";if(r==="pdf"){const o=await c(()=>import("./pdf-DnloWjiT.js"),[],import.meta.url);o.GlobalWorkerOptions.workerSrc=x;const t=await o.getDocument({data:new Uint8Array(i),isEvalSupported:!1}).promise,m=Math.min(t.numPages,Math.max(a,l||a)),s=[];for(let n=Math.max(1,a);n<=m;n++){const w=await(await t.getPage(n)).getTextContent();s.push(w.items.map(f=>(f.str||"")+(f.hasEOL?`
`:" ")).join(""))}await(t.destroy?.()??t.cleanup?.()),e=s.join(`

`)}else if(["xlsx","xlsm","xlsb","xls","ods","csv"].includes(r)){const o=await c(()=>import("./xlsx-DYas4hFQ.js"),[],import.meta.url),t=o.read(new Uint8Array(i),{type:"array",cellDates:!0,dense:!0});e=t.SheetNames.slice(Math.max(0,a-1),Math.max(a,l||a)).map(s=>`Foglio ${s}
`+o.utils.sheet_to_csv(t.Sheets[s],{FS:" | ",blankrows:!1})).join(`

`)}else r==="docx"?e=(await(await c(()=>import("./index-CxCGvTCn.js").then(t=>t.i),__vite__mapDeps([0,1,2]),import.meta.url)).extractRawText({arrayBuffer:i})).value:["txt","rtf","csv"].includes(r)?(e=new TextDecoder().decode(i),r==="rtf"&&(e=e.replace(/\\[a-z]+-?\d* ?|[{}]/g," "))):e=(new TextDecoder("latin1").decode(i).match(/[\x20-\x7e\xc0-\xff]{4,}/g)||[]).join(`
`);return e.length>d?e.slice(0,d):e}export{h as estraiTesto};
