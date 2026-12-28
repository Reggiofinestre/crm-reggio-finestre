const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-D0Pnm-vt.js","./index-C-jW3L9U.js","./index-DLzKG6GL.css"])))=>i.map(i=>d[i]);
import{_ as c,w as _}from"./index-C-jW3L9U.js";const d=2e5;async function h(u,p,{startPage:o=1,endPage:l=2}={}){const s=(u.match(/\.([a-z0-9]+)$/i)||[])[1]?.toLowerCase()||"",i=await p.arrayBuffer();let e="";if(s==="pdf"){const a=await c(()=>import("./pdf-DnloWjiT.js"),[],import.meta.url);a.GlobalWorkerOptions.workerSrc=_;const t=await a.getDocument({data:new Uint8Array(i),isEvalSupported:!1}).promise,m=Math.min(t.numPages,Math.max(o,l||o)),r=[];for(let n=Math.max(1,o);n<=m;n++){const x=await(await t.getPage(n)).getTextContent();r.push(x.items.map(f=>(f.str||"")+(f.hasEOL?`
`:" ")).join(""))}await(t.destroy?.()??t.cleanup?.()),e=r.join(`

`)}else if(["xlsx","xlsm","xlsb","xls","ods","csv"].includes(s)){const a=await c(()=>import("./xlsx-DYas4hFQ.js"),[],import.meta.url),t=a.read(new Uint8Array(i),{type:"array",cellDates:!0,dense:!0});e=t.SheetNames.slice(Math.max(0,o-1),Math.max(o,l||o)).map(r=>`Foglio ${r}
`+a.utils.sheet_to_csv(t.Sheets[r],{FS:" | ",blankrows:!1})).join(`

`)}else s==="docx"?e=(await(await c(()=>import("./index-D0Pnm-vt.js").then(t=>t.i),__vite__mapDeps([0,1,2]),import.meta.url)).extractRawText({arrayBuffer:i})).value:["txt","rtf","csv"].includes(s)?(e=new TextDecoder().decode(i),s==="rtf"&&(e=e.replace(/\\[a-z]+-?\d* ?|[{}]/g," "))):e=(new TextDecoder("latin1").decode(i).match(/[\x20-\x7e\xc0-\xff]{4,}/g)||[]).join(`
`);return e.length>d?e.slice(0,d):e}export{h as estraiTesto};
