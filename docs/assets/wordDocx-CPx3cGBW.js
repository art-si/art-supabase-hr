const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/docx-preview-BJlXJcSv.js","assets/rolldown-runtime-DUjHZjTj.js","assets/jszip.min-Dr8maEY-.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"./wordViewport-BwCfYJ7J.js";import{c as r,r as i}from"./export-BKkwmwZM.js";import{t as a}from"./messages-DAUiYgM3.js";import{f as o,n as s,v as c,x as l}from"./zoom-BkXV_Got.js";import{Dt as u,Et as d,Pt as f,gt as p,r as m}from"./dist-DETQ5sav.js";import{i as h,n as g,r as _,t as v}from"./printLayout-2yHiGQrD.js";import{t as y}from"./preload-helper-CU3mMTsW.js";function b(e,t){if(!e)return t;let n=e.ownerDocument.defaultView?.getComputedStyle(e).minHeight||``,r=/^(\d+(?:\.\d+)?)px$/.exec(n.trim()),i=r?Number(r[1]):0;return Number.isFinite(i)&&i>0?i:t}function x(e,t,n){let r=e.querySelector(`.docx-wrapper`);if(!r)return()=>{};let i=e.ownerDocument.defaultView,a=i?.MutationObserver,o=!1,s=[],c=()=>{if(o||r.dataset.docxPaginating===`true`||r.dataset.docxPaginationScheduled===`true`)return;let a=[];for(let n of Array.from(r.children))if(n.matches(`section.docx`)){let r=e.ownerDocument.createElement(`div`);r.className=t?`docx-page-frame`:`docx-flow-frame`,r.dataset.docxResponsiveFrame=`true`;let o=i?.getComputedStyle(n).backgroundColor;o&&r.style.setProperty(`--file-viewer-docx-page-background`,o),n.before(r),r.appendChild(n),a.push(r)}else n.getAttribute(`data-docx-responsive-frame`)===`true`&&a.push(n);(a.length!==s.length||a.some((e,t)=>e!==s[t]))&&(s=a,n([...s]))},l=a?new a(c):null;return l?.observe(r,{childList:!0,attributes:!0,attributeFilter:[`data-docx-paginating`,`data-docx-pagination-scheduled`,`data-docx-paginated`]}),c(),()=>{o=!0,l?.disconnect(),s=[]}}var S={width:794,height:1123},C=new Set([`file:`,`about:`,`data:`]),w=.24,T=3,E=.15,D=20555,O=e=>{let t=typeof e.renderAsync==`function`?e:e.default;if(!t||typeof t.renderAsync!=`function`)throw TypeError(`@file-viewer/docx did not expose a compatible renderAsync function.`);return t},k=(()=>{let e={module:null,async load(){return this.module||(this.module=y(()=>import(`./docx-preview-BJlXJcSv.js`),__vite__mapDeps([0,1,2]))),this.module}};return async()=>O(await e.load())})(),A=(e,t)=>{if((e.byteLength>=4?new DataView(e).getUint16(0,!1):0)!==D)throw Error(a(t?.options)(`word.error.invalidDocx`))},j=e=>e.ownerDocument.defaultView,M=e=>{let t=[e.ownerDocument.URL,j(e)?.location?.href,globalThis.location?.href].filter(Boolean);for(let e of t)try{return new URL(e).protocol}catch{}return``},N=(e,t)=>t?.worker===!1?!1:t?.worker===!0||!!((j(e)?.Worker??globalThis.Worker)&&t?.workerUrl&&!C.has(M(e))),P=e=>{let t=j(e)?.matchMedia??globalThis.matchMedia;return typeof t==`function`&&t(`(prefers-color-scheme: dark)`).matches},F=(e,t,n)=>{if(n?.darkMode!==void 0)return n.darkMode;let r=m(t?.options?.theme);return r===`dark`||r!==`light`&&P(e)},I=(e,t)=>!e||t?e:/[?&]file-viewer-docx=[^&#]*/.test(e)?e.replace(/([?&])file-viewer-docx=[^&#]*/,`$1file-viewer-docx=${p}`):`${e}${e.includes(`?`)?`&`:`?`}file-viewer-docx=${p}`,L=(e,t,n)=>{let r=t?.options?.docx,i=f(e.ownerDocument),a=N(e,r),o=r?.visualPagination===!0,s=F(e,t,r),c=e=>{(e.phase===`render`||e.phase===`layout`||e.phase===`done`)&&n()},l=r?.externalLinkPolicy??`block`,p=r?.externalResourcePolicy??`block`,m={useWorker:a,exposeDisplayTargets:r?.exposeDisplayTargets===!0,reviewMode:r?.reviewMode??`all`,breakPages:!0,fixedPageHeight:o,ignoreLastRenderedPageBreak:r?.ignoreLastRenderedPageBreak??!o,externalLinkPolicy:l,externalResourcePolicy:p,darkMode:s,reviewPresentation:`inline`,progress:c};return a&&(m.workerUrl=I(u(r,i),!!r?.workerUrl),m.workerJsZipUrl=I(d(r,i),!!r?.workerJsZipUrl)),r?.workerTimeout!==void 0&&(m.workerTimeout=r.workerTimeout),r?.renderPageBatchSize===void 0?r?.progressive===!1&&(m.renderPageBatchSize=2**53-1):m.renderPageBatchSize=r.renderPageBatchSize,r?.renderYieldEveryMs!==void 0&&(m.renderYieldEveryMs=r.renderYieldEveryMs),r?.strictWordCompatibility!==void 0&&(m.strictWordCompatibility=r.strictWordCompatibility),r?.paginationTolerance!==void 0&&(m.paginationTolerance=r.paginationTolerance),r?.maxDynamicPaginationPasses!==void 0&&(m.maxDynamicPaginationPasses=r.maxDynamicPaginationPasses),r?.awaitLayout!==void 0&&(m.awaitLayout=r.awaitLayout),r?.preserveComplexFieldResults!==void 0&&(m.preserveComplexFieldResults=r.preserveComplexFieldResults),r?.updatePageReferences!==void 0&&(m.updatePageReferences=r.updatePageReferences),r?.hideWebHiddenContent!==void 0&&(m.hideWebHiddenContent=r.hideWebHiddenContent),r?.renderAltChunks!==void 0&&(m.renderAltChunks=r.renderAltChunks),m},R=(e,t)=>{let n=j(t)?.HTMLElement;return n?e instanceof n:e instanceof HTMLElement},z=`
.docx-fit-viewer {
  box-sizing: border-box;
  height: 100%;
  overflow: auto;
  background: var(--file-viewer-render-surface-background, #ececec);
  color-scheme: light;
}
.docx-fit-viewer[data-docx-dark-mode='true'] {
  background: var(--file-viewer-render-surface-background, #242424);
  color-scheme: dark;
}
.docx-fit-viewer .docx-wrapper {
  box-sizing: border-box;
  min-width: 0 !important;
  width: 100% !important;
  padding: 24px 14px 40px !important;
  background: var(--file-viewer-render-surface-background, #e7e9ec) !important;
}
.docx-fit-viewer[data-docx-dark-mode='true'] .docx-wrapper {
  background: var(--file-viewer-render-surface-background, #242424) !important;
}
.docx-fit-viewer .docx-page-frame {
  position: relative;
  width: 100%;
  min-width: 0;
  margin: 0 auto 24px;
  overflow: visible;
}
.docx-fit-viewer .docx-flow-frame {
  position: relative;
  width: 100%;
  min-width: 0;
  margin: 0 auto 28px;
  overflow: visible;
}
.docx-fit-viewer .docx-page-frame > section.docx,
.docx-fit-viewer .docx-flow-frame > section.docx {
  position: absolute;
  top: 0;
  left: 50%;
  margin: 0 !important;
  background-color: var(--file-viewer-docx-page-background, #fff);
  box-shadow: 0 2px 14px rgba(25, 35, 48, 0.18);
  box-sizing: border-box;
  overflow: hidden;
  transform-origin: top center;
}
.docx-fit-viewer[data-docx-dark-mode='true'] .docx-page-frame > section.docx,
.docx-fit-viewer[data-docx-dark-mode='true'] .docx-flow-frame > section.docx {
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.8);
  outline: 1px solid rgba(255, 255, 255, 0.15);
  outline-offset: -1px;
}
.docx-fit-viewer .docx-flow-frame > section.docx {
  height: auto !important;
  min-height: var(--docx-page-height, auto) !important;
  overflow: visible !important;
}
.docx-fit-viewer .docx-page-frame > section.docx > article,
.docx-fit-viewer .docx-flow-frame > section.docx > article {
  position: relative;
  z-index: 1;
}
`;function B(e){let t=e.ownerDocument.createElement(`style`);return t.textContent=z,e.prepend(t),t}function V(r,i){r.classList.add(`docx-fit-viewer`);let a=B(r),u=i?.options?.docx?.visualPagination===!0,d=[],f=j(r),p=f?.ResizeObserver,m=0,h=1,g=1,_=1,v=s(),y=e=>n(e,w,T),b=()=>{let e=g,t=_,n=!1;d.forEach(i=>{let a=i.firstElementChild;if(!R(a,r))return;a.style.transform=`translateX(-50%)`;let o=a.offsetWidth,s=u?a.offsetHeight:Math.max(a.scrollHeight,a.offsetHeight);if(!o||!s)return;let c=Math.max(r.clientWidth-28,120),l=Math.min(1,Math.max(w,c/o)),d=y(l*h);n||(e=d,t=l,n=!0),a.style.transform=`translateX(-50%) scale(${d})`,i.style.width=`${Math.ceil(Math.max(o*d,r.clientWidth-28,120))}px`,i.style.maxWidth=`none`,i.style.height=`${Math.ceil(s*d)}px`}),n&&(g=e,_=t,v.emit())},S=()=>{f?(f.cancelAnimationFrame(m),m=f.requestAnimationFrame(()=>{b()})):b()},C=()=>({scale:g,label:`${Math.round(g*100)}%`,canZoomIn:g<T,canZoomOut:g>w,canReset:h!==1,minScale:w,maxScale:T}),D=t=>(e(t)&&(h=t,f?.cancelAnimationFrame(m),b()),C()),O=t=>e(t)?D(y(t)/_):C(),k=()=>{for(let e of d){let t=H(e);if(t&&t.offsetWidth&&t.offsetHeight)return{width:t.offsetWidth,height:U(e)?Math.max(t.scrollHeight,t.offsetHeight):t.offsetHeight}}return null},A=n=>{let i=k(),a=t(r,n);if(!i||!a)return{applied:!1,mode:n.mode,resize:n.resize,source:n.source,reason:`unmeasurable`,provider:`zoom`};let s=n.mode===`auto`?`width`:n.mode,c=o({mode:s,viewportWidth:a.width,viewportHeight:a.height,contentWidth:i.width,contentHeight:i.height,currentScale:g,minScale:n.minScale??w,maxScale:n.maxScale??T});if(!c||!e(c))return{applied:!1,mode:n.mode,resize:n.resize,source:n.source,reason:`unmeasurable`,provider:`zoom`};let l=O(c);return{applied:!0,mode:n.mode,resize:n.resize,scale:l.scale,source:n.source,provider:`zoom`}};r.dataset.viewerZoomProvider=`docx`,c(r,{zoomIn:()=>D((g+E)/Math.max(_,.01)),zoomOut:()=>D((g-E)/Math.max(_,.01)),resetZoom:()=>D(1),setZoom:O,fit:A,getState:C,subscribe:v.subscribe});let M=p?new p(S):null;M?.observe(r);let N=x(r,u,e=>{M?.disconnect(),M?.observe(r),d=e,d.forEach(e=>{let t=H(e);t&&M?.observe(t)}),S()});return b(),()=>{f?.cancelAnimationFrame(m),M?.disconnect(),N(),l(r),a.remove(),r.classList.remove(`docx-fit-viewer`)}}function H(e){let t=e.firstElementChild,n=e.ownerDocument.defaultView?.HTMLElement;return n&&t instanceof n?t:null}function U(e){return!!e?.classList.contains(`docx-flow-frame`)}function W(e){return!!e?.classList.contains(`docx-canvas-sheet`)}function G(e){let t=e?H(e):null;if(!t)return S;let n=h(t,S);return U(e)?{width:n.width,height:Math.max(t.scrollHeight||0,t.offsetHeight||0,b(t,S.height))}:n}function K(e,t){var n;if(W(e)){v(e,t),(n=e.dataset).viewerPrintPageIndex||(n.viewerPrintPageIndex=`0`),e.classList.remove(`docx-canvas-sheet-pending`,`docx-canvas-sheet-virtualized`),e.style.position=`relative`,e.style.contain=`none`,e.style.margin=`0 auto 18px`,e.style.boxShadow=`none`;return}let r=U(e),i=_(t.width),a=_(t.height);v(e,t,{heightMode:r?`min`:`fixed`}),e.style.margin=`0 auto 18px`;let o=H(e);o&&(o.style.position=`relative`,o.style.top=`auto`,o.style.left=`auto`,o.style.width=i,o.style.maxWidth=`none`,o.style.minHeight=r?`0`:a,o.style.height=r?`auto`:a,o.style.margin=`0 auto`,o.style.transform=`none`,o.style.transformOrigin=`top left`,o.style.overflow=r?`visible`:`hidden`,o.style.boxShadow=`none`)}function q(e){let t=Array.from(e.querySelectorAll(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)),n=t[0],r=G(n),i=W(n)?`.viewer-export-content .docx-canvas-sheet`:U(n)?`.viewer-export-content .docx-flow-frame`:`.viewer-export-content .docx-page-frame`;return g({selector:i,width:r.width,height:U(n)?b(H(n),S.height):r.height,heightMode:U(n)?`min`:`fixed`,pages:t.some(U)?void 0:t.map(G)})}async function J(e){let t=j(e),n=!!e.querySelector(`.docx-canvas-sheet`),a=t?.__docxCanvasMaterializeAllPages,o=!1;n&&typeof a==`function`&&(await a.call(t,`file-viewer-print-snapshot`),await r(t),o=!0);try{let t=`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`,n=Array.from(e.querySelectorAll(t)),r=e.cloneNode(!0);i(e,r);let a=r.querySelector(`.docx-wrapper`),o=a?a.cloneNode(!1):e.ownerDocument.createElement(`div`);o.classList.add(`docx-print-document`),o.style.padding=`0`,o.style.background=`transparent`;let s=Array.from(r.querySelectorAll(`style`)).filter(e=>!e.textContent?.includes(`.docx-fit-viewer`)).map(e=>e.outerHTML).join(``);return r.querySelectorAll(t).forEach((e,t)=>{e.dataset.viewerPrintPageIndex=String(t),K(e,G(n[t])),o.appendChild(e.cloneNode(!0))}),o.childElementCount?`${s}${o.outerHTML}`:r.innerHTML}finally{if(o&&t){let n=e.ownerDocument.createEvent(`Event`);n.initEvent(`afterprint`,!1,!1),t.dispatchEvent(n)}}}async function Y(e,t,n){var r,i;A(e,n),t.replaceChildren();let a=!1,o=()=>{var e;a||(a=!0,(e=n?.onProgressiveRender)==null||e.call(n))},s=L(t,n,o),{defaultOptions:c,renderAsync:l,disposeRenderedDocument:u}=await k();t.dataset.docxWorker=s.useWorker?`self`:`false`,t.dataset.docxDarkMode=s.darkMode?`true`:`false`,await l(e,t,void 0,{...c,...s}),o();let d=V(t,n);return(r=n?.registerExportAdapter)==null||r.call(n,{includeDocumentStyles:!1,getPrintMaskPages:()=>Array.from(t.querySelectorAll(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)),beforeSnapshot:()=>{let e=j(t);e&&e.dispatchEvent(new e.Event(`resize`))},printStyle:()=>q(t),toHtml:()=>J(t)}),(i=n?.registerThumbnailAdapter)==null||i.call(n,{getTarget:()=>t.querySelector(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)||t}),{$el:t,unmount(){var e,r;(e=n?.registerExportAdapter)==null||e.call(n,null),(r=n?.registerThumbnailAdapter)==null||r.call(n,null),d(),u(t),delete t.dataset.docxWorker,delete t.dataset.docxDarkMode,t.replaceChildren()}}}export{L as createDocxOptions,Y as default};