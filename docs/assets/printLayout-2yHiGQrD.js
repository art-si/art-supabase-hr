var e=e=>!Number.isFinite(e)||e<=0?0:Number(e.toFixed(3)),t=t=>`${e(t)}px`,n=t=>`${Number((e(t)/96).toFixed(4))}in`,r=e=>{let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:0},i=(t,n={})=>{let i=t.ownerDocument.defaultView?.getComputedStyle(t),a=i&&i.boxSizing!==`border-box`?[`paddingLeft`,`paddingRight`,`borderLeftWidth`,`borderRightWidth`].reduce((e,t)=>e+r(i[t]),0):0,o=i&&i.boxSizing!==`border-box`?[`paddingTop`,`paddingBottom`,`borderTopWidth`,`borderBottomWidth`].reduce((e,t)=>e+r(i[t]),0):0,s=r(i?.width||``),c=r(i?.height||``)||r(i?.minHeight||``),l=(s?s+a:0)||t.offsetWidth||n.width||t.getBoundingClientRect().width,u=(c?c+o:0)||t.offsetHeight||n.height||t.getBoundingClientRect().height;return{width:e(l),height:e(u)}},a=(e,n,r={})=>{let i=t(n.width),a=t(n.height),o=r.heightMode||`fixed`;e.classList.add(`viewer-print-page`),e.style.setProperty(`--viewer-print-page-width`,i),e.style.setProperty(`--viewer-print-page-height`,a),e.style.width=i,e.style.maxWidth=`none`,e.style.minHeight=a,o===`fixed`?(e.style.height=a,e.style.overflow=`hidden`):(e.style.height=`auto`,e.style.overflow=`visible`)},o=({selector:r,width:i,height:a,heightMode:o=`fixed`,pages:s})=>{let c=t(i),l=t(a),u=o===`fixed`?`height:${l}!important;min-height:${l}!important;overflow:hidden!important;`:`height:auto!important;min-height:${l}!important;overflow:visible!important;`,d=o===`fixed`&&s&&s.length>1&&s.every(e=>Number.isFinite(e.width)&&e.width>0&&Number.isFinite(e.height)&&e.height>0)&&s.some(t=>e(t.width)!==e(i)||e(t.height)!==e(a))?s:[],f=d.map((e,n)=>{let i=`file-viewer-print-page-${n}`,a=t(e.width),o=t(e.height);return`
      @page ${i} { size: ${a} ${o}; margin: 0; }
      @media print {
        ${r}[data-viewer-print-page-index="${n}"] {
          page: ${i}; width: ${a}!important; height: ${o}!important; min-height: ${o}!important;
        }
      }
    `}).join(``);return`
    @page { size: ${n(i)} ${n(a)}; margin: 0; }
    @media print {
      html, body {
        width: ${c};
        min-width: ${c};
        margin: 0 !important;
        padding: 0 !important;
        min-height: 0 !important;
        background: #ffffff !important;
      }
      .viewer-export-shell,
      .viewer-export-content {
        width: ${c} !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      ${r} {
        width: ${c}!important;
        max-width: none!important;
        ${u}
        margin: 0!important;
        box-shadow: none!important;
        border: 0!important;
        break-after: page;
        page-break-after: always;
      }
      ${r}:last-child {
        break-after: auto;
        page-break-after: auto;
      }
    }
    ${f}
    ${d.length?`@media print {
      html, body, .viewer-export-shell, .viewer-export-content {
        width: auto!important; min-width: 0!important; max-width: none!important;
      }
    }`:``}
  `};export{i,o as n,t as r,a as t};