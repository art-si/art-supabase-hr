const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/docx-preview-DOPaMyWq.js","assets/rolldown-runtime-C0FnF6B9.js","assets/jszip.min-Djd_ztcp.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DwKZwFZw.js";import{c as t,r as n}from"./export-Dtx4t_tz.js";import{t as r}from"./messages-DAUiYgM3.js";import{f as i,n as a,v as o,x as s}from"./zoom-Q2Vr7-Jg.js";import{Dt as c,Et as l,Pt as u,gt as d,r as f}from"./dist-Dxg7YLwt.js";import{i as p,n as m,r as h,t as g}from"./printLayout-2yHiGQrD.js";import{n as _,r as v,t as y}from"./wordViewport-BwCfYJ7J.js";function b(e,t){if(!e)return t;let n=e.ownerDocument.defaultView?.getComputedStyle(e).minHeight||``,r=/^(\d+(?:\.\d+)?)px$/.exec(n.trim()),i=r?Number(r[1]):0;return Number.isFinite(i)&&i>0?i:t}function x(e,t,n){let r=e.querySelector(`.docx-wrapper`);if(!r)return()=>{};let i=e.ownerDocument.defaultView,a=i?.MutationObserver,o=!1,s=[],c=()=>{if(o||r.dataset.docxPaginating===`true`||r.dataset.docxPaginationScheduled===`true`)return;let a=[];for(let n of Array.from(r.children))if(n.matches(`section.docx`)){let r=e.ownerDocument.createElement(`div`);r.className=t?`docx-page-frame`:`docx-flow-frame`,r.dataset.docxResponsiveFrame=`true`;let o=i?.getComputedStyle(n).backgroundColor;o&&r.style.setProperty(`--file-viewer-docx-page-background`,o),n.before(r),r.appendChild(n),a.push(r)}else n.getAttribute(`data-docx-responsive-frame`)===`true`&&a.push(n);(a.length!==s.length||a.some((e,t)=>e!==s[t]))&&(s=a,n([...s]))},l=a?new a(c):null;return l?.observe(r,{childList:!0,attributes:!0,attributeFilter:[`data-docx-paginating`,`data-docx-pagination-scheduled`,`data-docx-paginated`]}),c(),()=>{o=!0,l?.disconnect(),s=[]}}var S={width:794,height:1123},C=new Set([`file:`,`about:`,`data:`]),w=.24,T=3,E=.15,D=20555,O=e=>{let t=typeof e.renderAsync==`function`?e:e.default;if(!t||typeof t.renderAsync!=`function`)throw TypeError(`@file-viewer/docx did not expose a compatible renderAsync function.`);return t},k=(()=>{let t={module:null,async load(){return this.module||(this.module=e(()=>import(`./docx-preview-DOPaMyWq.js`),__vite__mapDeps([0,1,2]))),this.module}};return async()=>O(await t.load())})(),A=(e,t)=>{if((e.byteLength>=4?new DataView(e).getUint16(0,!1):0)!==D)throw Error(r(t?.options)(`word.error.invalidDocx`))},j=e=>e.ownerDocument.defaultView,M=e=>{let t=[e.ownerDocument.URL,j(e)?.location?.href,globalThis.location?.href].filter(Boolean);for(let e of t)try{return new URL(e).protocol}catch{}return``},N=(e,t)=>t?.worker===!1?!1:t?.worker===!0||!!((j(e)?.Worker??globalThis.Worker)&&t?.workerUrl&&!C.has(M(e))),P=e=>{let t=j(e)?.matchMedia??globalThis.matchMedia;return typeof t==`function`&&t(`(prefers-color-scheme: dark)`).matches},F=(e,t,n)=>{if(n?.darkMode!==void 0)return n.darkMode;let r=f(t?.options?.theme);return r===`dark`||r!==`light`&&P(e)},I=(e,t)=>!e||t?e:/[?&]file-viewer-docx=[^&#]*/.test(e)?e.replace(/([?&])file-viewer-docx=[^&#]*/,`$1file-viewer-docx=${d}`):`${e}${e.includes(`?`)?`&`:`?`}file-viewer-docx=${d}`,L=(e,t,n)=>{let r=t?.options?.docx,i=u(e.ownerDocument),a=N(e,r),o=r?.visualPagination===!0,s=F(e,t,r),d=e=>{(e.phase===`render`||e.phase===`layout`||e.phase===`done`)&&n()},f=r?.externalLinkPolicy??`block`,p=r?.externalResourcePolicy??`block`,m={useWorker:a,exposeDisplayTargets:r?.exposeDisplayTargets===!0,reviewMode:r?.reviewMode??`all`,breakPages:!0,fixedPageHeight:o,ignoreLastRenderedPageBreak:r?.ignoreLastRenderedPageBreak??!o,externalLinkPolicy:f,externalResourcePolicy:p,darkMode:s,reviewPresentation:`inline`,progress:d};return a&&(m.workerUrl=I(c(r,i),!!r?.workerUrl),m.workerJsZipUrl=I(l(r,i),!!r?.workerJsZipUrl)),r?.workerTimeout!==void 0&&(m.workerTimeout=r.workerTimeout),r?.renderPageBatchSize===void 0?r?.progressive===!1&&(m.renderPageBatchSize=2**53-1):m.renderPageBatchSize=r.renderPageBatchSize,r?.renderYieldEveryMs!==void 0&&(m.renderYieldEveryMs=r.renderYieldEveryMs),r?.strictWordCompatibility!==void 0&&(m.strictWordCompatibility=r.strictWordCompatibility),r?.paginationTolerance!==void 0&&(m.paginationTolerance=r.paginationTolerance),r?.maxDynamicPaginationPasses!==void 0&&(m.maxDynamicPaginationPasses=r.maxDynamicPaginationPasses),r?.awaitLayout!==void 0&&(m.awaitLayout=r.awaitLayout),r?.preserveComplexFieldResults!==void 0&&(m.preserveComplexFieldResults=r.preserveComplexFieldResults),r?.updatePageReferences!==void 0&&(m.updatePageReferences=r.updatePageReferences),r?.hideWebHiddenContent!==void 0&&(m.hideWebHiddenContent=r.hideWebHiddenContent),r?.renderAltChunks!==void 0&&(m.renderAltChunks=r.renderAltChunks),m},R=(e,t)=>{let n=j(t)?.HTMLElement;return n?e instanceof n:e instanceof HTMLElement},z=`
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
`;function B(e){let t=e.ownerDocument.createElement(`style`);return t.textContent=z,e.prepend(t),t}function V(e,t){e.classList.add(`docx-fit-viewer`);let n=B(e),r=t?.options?.docx?.visualPagination===!0,c=[],l=j(e),u=l?.ResizeObserver,d=0,f=1,p=1,m=1,h=a(),g=e=>y(e,w,T),b=()=>{let t=p,n=m,i=!1;c.forEach(a=>{let o=a.firstElementChild;if(!R(o,e))return;o.style.transform=`translateX(-50%)`;let s=o.offsetWidth,c=r?o.offsetHeight:Math.max(o.scrollHeight,o.offsetHeight);if(!s||!c)return;let l=Math.max(e.clientWidth-28,120),u=Math.min(1,Math.max(w,l/s)),d=g(u*f);i||(t=d,n=u,i=!0),o.style.transform=`translateX(-50%) scale(${d})`,a.style.width=`${Math.ceil(Math.max(s*d,e.clientWidth-28,120))}px`,a.style.maxWidth=`none`,a.style.height=`${Math.ceil(c*d)}px`}),i&&(p=t,m=n,h.emit())},S=()=>{if(!l){b();return}l.cancelAnimationFrame(d),d=l.requestAnimationFrame(()=>{b()})},C=()=>({scale:p,label:`${Math.round(p*100)}%`,canZoomIn:p<T,canZoomOut:p>w,canReset:f!==1,minScale:w,maxScale:T}),D=e=>_(e)?(f=e,l?.cancelAnimationFrame(d),b(),C()):C(),O=e=>_(e)?D(g(e)/m):C(),k=()=>{for(let e of c){let t=H(e);if(t&&t.offsetWidth&&t.offsetHeight)return{width:t.offsetWidth,height:U(e)?Math.max(t.scrollHeight,t.offsetHeight):t.offsetHeight}}return null},A=t=>{let n=k(),r=v(e,t);if(!n||!r)return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let a=t.mode===`auto`?`width`:t.mode,o=i({mode:a,viewportWidth:r.width,viewportHeight:r.height,contentWidth:n.width,contentHeight:n.height,currentScale:p,minScale:t.minScale??w,maxScale:t.maxScale??T});if(!o||!_(o))return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let s=O(o);return{applied:!0,mode:t.mode,resize:t.resize,scale:s.scale,source:t.source,provider:`zoom`}};e.dataset.viewerZoomProvider=`docx`,o(e,{zoomIn:()=>D((p+E)/Math.max(m,.01)),zoomOut:()=>D((p-E)/Math.max(m,.01)),resetZoom:()=>D(1),setZoom:O,fit:A,getState:C,subscribe:h.subscribe});let M=u?new u(S):null;M?.observe(e);let N=x(e,r,t=>{M?.disconnect(),M?.observe(e),c=t,c.forEach(e=>{let t=H(e);t&&M?.observe(t)}),S()});return b(),()=>{l?.cancelAnimationFrame(d),M?.disconnect(),N(),s(e),n.remove(),e.classList.remove(`docx-fit-viewer`)}}function H(e){let t=e.firstElementChild,n=e.ownerDocument.defaultView?.HTMLElement;return n&&t instanceof n?t:null}function U(e){return!!e?.classList.contains(`docx-flow-frame`)}function W(e){return!!e?.classList.contains(`docx-canvas-sheet`)}function G(e){let t=e?H(e):null;if(!t)return S;let n=p(t,S);return U(e)?{width:n.width,height:Math.max(t.scrollHeight||0,t.offsetHeight||0,b(t,S.height))}:n}function K(e,t){var n;if(W(e)){g(e,t),(n=e.dataset).viewerPrintPageIndex||(n.viewerPrintPageIndex=`0`),e.classList.remove(`docx-canvas-sheet-pending`,`docx-canvas-sheet-virtualized`),e.style.position=`relative`,e.style.contain=`none`,e.style.margin=`0 auto 18px`,e.style.boxShadow=`none`;return}let r=U(e),i=h(t.width),a=h(t.height);g(e,t,{heightMode:r?`min`:`fixed`}),e.style.margin=`0 auto 18px`;let o=H(e);o&&(o.style.position=`relative`,o.style.top=`auto`,o.style.left=`auto`,o.style.width=i,o.style.maxWidth=`none`,o.style.minHeight=r?`0`:a,o.style.height=r?`auto`:a,o.style.margin=`0 auto`,o.style.transform=`none`,o.style.transformOrigin=`top left`,o.style.overflow=r?`visible`:`hidden`,o.style.boxShadow=`none`)}function q(e){let t=Array.from(e.querySelectorAll(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)),n=t[0],r=G(n),i=W(n)?`.viewer-export-content .docx-canvas-sheet`:U(n)?`.viewer-export-content .docx-flow-frame`:`.viewer-export-content .docx-page-frame`;return m({selector:i,width:r.width,height:U(n)?b(H(n),S.height):r.height,heightMode:U(n)?`min`:`fixed`,pages:t.some(U)?void 0:t.map(G)})}async function J(e){let r=j(e),i=!!e.querySelector(`.docx-canvas-sheet`),a=r?.__docxCanvasMaterializeAllPages,o=!1;i&&typeof a==`function`&&(await a.call(r,`file-viewer-print-snapshot`),await t(r),o=!0);try{let t=`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`,r=Array.from(e.querySelectorAll(t)),i=e.cloneNode(!0);n(e,i);let a=i.querySelector(`.docx-wrapper`),o=a?a.cloneNode(!1):e.ownerDocument.createElement(`div`);o.classList.add(`docx-print-document`),o.style.padding=`0`,o.style.background=`transparent`;let s=Array.from(i.querySelectorAll(`style`)).filter(e=>!e.textContent?.includes(`.docx-fit-viewer`)).map(e=>e.outerHTML).join(``);return i.querySelectorAll(t).forEach((e,t)=>{e.dataset.viewerPrintPageIndex=String(t),K(e,G(r[t])),o.appendChild(e.cloneNode(!0))}),o.childElementCount?`${s}${o.outerHTML}`:i.innerHTML}finally{if(o&&r){let t=e.ownerDocument.createEvent(`Event`);t.initEvent(`afterprint`,!1,!1),r.dispatchEvent(t)}}}async function Y(e,t,n){var r,i;A(e,n),t.replaceChildren();let a=!1,o=()=>{var e;a||(a=!0,(e=n?.onProgressiveRender)==null||e.call(n))},s=L(t,n,o),{defaultOptions:c,renderAsync:l,disposeRenderedDocument:u}=await k();t.dataset.docxWorker=s.useWorker?`self`:`false`,t.dataset.docxDarkMode=s.darkMode?`true`:`false`,await l(e,t,void 0,{...c,...s}),o();let d=V(t,n);return(r=n?.registerExportAdapter)==null||r.call(n,{includeDocumentStyles:!1,getPrintMaskPages:()=>Array.from(t.querySelectorAll(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)),beforeSnapshot:()=>{let e=j(t);e&&e.dispatchEvent(new e.Event(`resize`))},printStyle:()=>q(t),toHtml:()=>J(t)}),(i=n?.registerThumbnailAdapter)==null||i.call(n,{getTarget:()=>t.querySelector(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)||t}),{$el:t,unmount(){var e,r;(e=n?.registerExportAdapter)==null||e.call(n,null),(r=n?.registerThumbnailAdapter)==null||r.call(n,null),d(),u(t),delete t.dataset.docxWorker,delete t.dataset.docxDarkMode,t.replaceChildren()}}}export{L as createDocxOptions,Y as default};