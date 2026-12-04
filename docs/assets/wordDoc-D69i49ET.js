import{f as e,n as t,v as n,x as r}from"./zoom-BkXV_Got.js";import{n as i,r as a,t as o}from"./wordViewport-BwCfYJ7J.js";import{n as s,r as c,t as l}from"./printLayout-2yHiGQrD.js";import{i as u,r as d,t as f}from"./viewer-Do9x1uzi.js";import"./dist-DETQ5sav.js";var p=`<span class="msdoc-page-break"></span>`,m=`<p class="msdoc-paragraph"><br></p>`,h={width:794,height:1123},g=.24,_=3,v=.15,y=`
.msdoc-stage{
  box-sizing:border-box;
  min-height:100%;
  padding:32px 24px 48px;
  background:var(--file-viewer-render-surface-background,#ececec);
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:24px;
}
.msdoc-page{
  width:min(100%,794px);
  box-sizing:border-box;
}
.msdoc-page > .msdoc-root{
  box-sizing:border-box;
  width:100%;
  max-width:none;
  min-height:1123px;
  padding:clamp(24px,7%,96px) clamp(20px,6%,88px);
  background:#fff;
  border:1px solid #d9d9d9;
  box-shadow:0 1px 3px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.12);
  overflow-wrap:anywhere;
}
/* 表格不能沿用正文的 anywhere 断词，否则旧 DOC 的列宽和单元格内容会被过度压缩。 */
.msdoc-page .msdoc-table{
  display:table;
  width:auto;
  max-width:100%;
  table-layout:fixed;
  border-collapse:collapse;
  border-spacing:0;
}
.msdoc-page .msdoc-table tbody,
.msdoc-page .msdoc-table tr{
  width:auto;
}
.msdoc-page .msdoc-cell{
  min-width:1.5em;
  padding:4px 6px;
  vertical-align:top;
  word-break:normal;
  overflow-wrap:normal;
  white-space:normal;
}
.msdoc-page .msdoc-cell .msdoc-paragraph{
  margin:0 0 4px;
  word-break:normal;
  overflow-wrap:break-word;
}
.msdoc-page .msdoc-cell .msdoc-paragraph:last-child{
  margin-bottom:0;
}
.msdoc-page .msdoc-cell span{
  white-space:normal;
}
.msdoc-page .msdoc-page-break{
  display:none;
}
[data-viewer-theme='dark'] .msdoc-stage{
  background:var(--file-viewer-render-surface-background,#111827);
}
[data-viewer-theme='dark'] .msdoc-page > .msdoc-root{
  color-scheme:dark;
  background:#161b22;
  border-color:rgba(139,148,158,.24);
  color:#e6edf3;
  box-shadow:0 18px 44px rgba(0,0,0,.36);
}
[data-viewer-theme='dark'] .msdoc-page > .msdoc-root span[style*='color:#000000']{
  color:#e6edf3!important;
}
[data-viewer-theme='dark'] .msdoc-page .msdoc-link{
  color:#58a6ff;
}
[data-viewer-theme='dark'] .msdoc-page .msdoc-attachment{
  border-color:rgba(139,148,158,.3);
  background:#21262d;
  color:#58a6ff;
}
@media (prefers-color-scheme:dark){
  [data-viewer-theme='system'] .msdoc-stage{
    background:var(--file-viewer-render-surface-background,#111827);
  }
  [data-viewer-theme='system'] .msdoc-page > .msdoc-root{
    color-scheme:dark;
    background:#161b22;
    border-color:rgba(139,148,158,.24);
    color:#e6edf3;
    box-shadow:0 18px 44px rgba(0,0,0,.36);
  }
  [data-viewer-theme='system'] .msdoc-page > .msdoc-root span[style*='color:#000000']{
    color:#e6edf3!important;
  }
  [data-viewer-theme='system'] .msdoc-page .msdoc-link{
    color:#58a6ff;
  }
  [data-viewer-theme='system'] .msdoc-page .msdoc-attachment{
    border-color:rgba(139,148,158,.3);
    background:#21262d;
    color:#58a6ff;
  }
}
@media (max-width: 860px){
  .msdoc-stage{
    padding:16px 12px 24px;
    gap:16px;
  }
  .msdoc-page{
    width:100%;
  }
  .msdoc-page > .msdoc-root{
    min-height:auto;
    padding:24px 20px;
    box-shadow:none;
  }
}
`,b=`
.msdoc-zoom-viewer{
  box-sizing:border-box;
  height:100%;
  overflow:auto;
  background:var(--file-viewer-render-surface-background,#ececec);
}
[data-viewer-theme='dark'] .msdoc-zoom-viewer{
  background:var(--file-viewer-render-surface-background,#111827);
}
@media (prefers-color-scheme:dark){
  [data-viewer-theme='system'] .msdoc-zoom-viewer{
    background:var(--file-viewer-render-surface-background,#111827);
  }
}
.msdoc-zoom-viewer .msdoc-stage{
  min-width:max-content;
}
.msdoc-zoom-viewer .msdoc-page{
  position:relative;
  max-width:none;
  overflow:visible;
}
.msdoc-zoom-viewer .msdoc-page > .msdoc-root{
  position:absolute;
  top:0;
  left:50%;
  width:${h.width}px;
  max-width:none;
  margin:0;
  transform-origin:top center;
}
`,x=e=>e.ownerDocument.defaultView;function S(e){return e.replace(/<(p|table|section)([^>]*?)style="([^"]*?\bbreak-before\s*:\s*page;?[^"]*?)"([^>]*)>/gi,e=>`${p}${e}`)}function C(e){return`<div class="msdoc-stage">${S(e).split(p).map(e=>`<section class="msdoc-page"><div class="msdoc-root">${e||m}</div></section>`).join(``)}</div>`}function w(e){let t=e.cloneNode(!0);return t.classList.remove(`msdoc-zoom-viewer`),t.querySelectorAll(`style[data-msdoc-zoom]`).forEach(e=>e.remove()),t.querySelectorAll(`.msdoc-stage, .msdoc-page, .msdoc-root`).forEach(e=>{e.style.height=`auto`,e.style.maxHeight=`none`,e.style.overflow=`visible`,e.style.transform=`none`}),t.querySelectorAll(`.msdoc-page`).forEach((e,t)=>{e.dataset.viewerPrintPageIndex=String(t),l(e,h,{heightMode:`min`}),e.style.position=`relative`,e.style.width=c(h.width),e.style.maxWidth=`none`,e.style.margin=`0 auto 18px`;let n=e.querySelector(`.msdoc-root`);n&&(n.style.position=`relative`,n.style.top=`auto`,n.style.left=`auto`,n.style.width=c(h.width),n.style.maxWidth=`none`,n.style.minHeight=c(h.height),n.style.height=`auto`,n.style.transform=`none`,n.style.transformOrigin=`top left`,n.style.boxShadow=`none`,n.style.border=`0`,n.style.overflow=`visible`)}),t.innerHTML}function T(){return s({selector:`.viewer-export-content .msdoc-page`,width:h.width,height:h.height,heightMode:`min`})}function E(s){let c=Array.from(s.querySelectorAll(`.msdoc-page`));if(!c.length)return()=>{};s.classList.add(`msdoc-zoom-viewer`);let l=x(s),u=l?.ResizeObserver,d=s.ownerDocument.createElement(`style`);d.dataset.msdocZoom=`true`,d.textContent=b,s.prepend(d);let f=t(),p=0,m=1,y=1,S=1,C=e=>o(e,g,_),w=()=>{let e=y,t=S,n=!1;c.forEach(r=>{let i=r.querySelector(`.msdoc-root`);if(!i)return;let a=i.offsetWidth||h.width,o=Math.max(i.scrollHeight,i.offsetHeight,h.height),c=Math.max(s.clientWidth-48,120),l=Math.min(1,Math.max(g,c/a)),u=C(l*m);n||(e=u,t=l,n=!0),i.style.transform=`translateX(-50%) scale(${u})`,r.style.width=`${Math.ceil(Math.max(a*u,120))}px`,r.style.height=`${Math.ceil(o*u)}px`}),n&&(y=e,S=t,f.emit())},T=()=>{l?(l.cancelAnimationFrame(p),p=l.requestAnimationFrame(()=>{w()})):w()},E=()=>({scale:y,label:`${Math.round(y*100)}%`,canZoomIn:y<_,canZoomOut:y>g,canReset:m!==1,minScale:g,maxScale:_}),D=e=>(i(e)&&(m=e,l?.cancelAnimationFrame(p),w()),E()),O=e=>i(e)?D(C(e)/S):E(),k=()=>{let e=c[0]?.querySelector(`.msdoc-root`);return!e?.offsetWidth||!e.offsetHeight?null:{width:e.offsetWidth,height:Math.max(e.scrollHeight,e.offsetHeight)}},A=t=>{let n=k(),r=a(s,t);if(!n||!r)return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let o=t.mode===`auto`?`width`:t.mode,c=e({mode:o,viewportWidth:r.width,viewportHeight:r.height,contentWidth:n.width,contentHeight:n.height,currentScale:y,minScale:t.minScale??g,maxScale:t.maxScale??_});if(!c||!i(c))return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let l=O(c);return{applied:!0,mode:t.mode,resize:t.resize,scale:l.scale,source:t.source,provider:`zoom`}};s.dataset.viewerZoomProvider=`doc`,n(s,{zoomIn:()=>D((y+v)/Math.max(S,.01)),zoomOut:()=>D((y-v)/Math.max(S,.01)),resetZoom:()=>D(1),setZoom:O,fit:A,getState:E,subscribe:f.subscribe});let j=u?new u(T):null;return j?.observe(s),c.forEach(e=>{let t=e.querySelector(`.msdoc-root`);t&&j?.observe(t)}),w(),()=>{l?.cancelAnimationFrame(p),j?.disconnect(),r(s),d.remove(),s.classList.remove(`msdoc-zoom-viewer`)}}async function D(e,t,n){return O(await f(e,{renderOptions:{reviewMode:n?.options?.docx?.reviewMode??`all`,css:u(),externalLinkPolicy:n?.options?.docx?.externalLinkPolicy??`block`,externalResourcePolicy:n?.options?.docx?.externalResourcePolicy??`block`}}),t,n)}function O(e,t,n){var r,i;let a=t.ownerDocument.defaultView;if(!a)throw Error(`The DOC target must belong to a browser document`);let o=t.ownerDocument.createElement(`style`);o.dataset.msdoc=``,o.textContent=`${e.css}\n${y}`;let s=t.ownerDocument.createElement(`div`);s.append(d(C(e.html),a)),t.replaceChildren(o,...Array.from(s.childNodes));let c=E(t);return(r=n?.registerExportAdapter)==null||r.call(n,{includeDocumentStyles:!1,getPrintMaskPages:()=>Array.from(t.querySelectorAll(`.msdoc-page`)),printStyle:T,toHtml:()=>w(t)}),(i=n?.registerThumbnailAdapter)==null||i.call(n,{getTarget:()=>t.querySelector(`.msdoc-page`)||t}),{$el:t,unmount(){var e,r;(e=n?.registerExportAdapter)==null||e.call(n,null),(r=n?.registerThumbnailAdapter)==null||r.call(n,null),c(),t.replaceChildren()}}}export{D as default,O as mountWordDocument};