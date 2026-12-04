import{n as e,r as t}from"./objectSpread2-BADuQQie.js";import{c as n,d as r,f as i,h as a,l as o,m as s,p as c,s as l,u}from"./art-file-viewer-BZODWNqm.js";import{n as d,o as f,r as p,t as ee}from"./printMask-l1Vxm084.js";function te(e,t){this.v=e,this.k=t}function m(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function h(e){if(Array.isArray(e))return e}function ne(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function re(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function g(e,t){return h(e)||ne(e,t)||_(e,t)||re()}function _(e,t){if(e){if(typeof e==`string`)return m(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?m(e,t):void 0}}function v(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof te;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}v.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},v.prototype.next=function(e){return this._invoke(`next`,e)},v.prototype.throw=function(e){return this._invoke(`throw`,e)},v.prototype.return=function(e){return this._invoke(`return`,e)};var ie=Object.entries,y=Object.setPrototypeOf,ae=Object.isFrozen,oe=Object.getPrototypeOf,se=Object.getOwnPropertyDescriptor,b=Object.freeze,x=Object.seal,ce=Object.create,S=typeof Reflect<`u`&&Reflect,C=S.apply,le=S.construct;b||(b=function(e){return e}),x||(x=function(e){return e}),C||(C=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)}),le||(le=function(e){return new e(...[...arguments].slice(1))});var w=A(Array.prototype.forEach);Array.prototype.indexOf;var ue=A(Array.prototype.lastIndexOf),de=A(Array.prototype.pop),fe=A(Array.prototype.push),pe=A(Array.prototype.slice),me=A(Array.prototype.splice),he=Array.isArray,ge=Oe(Set),_e=A(Set.prototype.add),ve=A(Set.prototype.has),T=A(String.prototype.toLowerCase),ye=A(String.prototype.toString),be=A(String.prototype.match),xe=A(String.prototype.replace),Se=A(String.prototype.indexOf),Ce=A(String.prototype.trim),we=A(Number.prototype.toString),Te=A(Boolean.prototype.toString),Ee=typeof BigInt>`u`?null:A(BigInt.prototype.toString),E=typeof Symbol>`u`?null:A(Symbol.prototype.toString),D=A(Object.prototype.hasOwnProperty),De=A(Object.prototype.toString),O=A(RegExp.prototype.test),k=Oe(TypeError);function A(e){return function(t){t instanceof RegExp&&(t.lastIndex=0);var n=[...arguments].slice(1);return C(e,t,n)}}function Oe(e){return function(){return le(e,[...arguments])}}function j(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:T;if(y&&y(e,null),!he(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(ae(t)||(t[r]=e),i=e)}e[i]=!0}return e}function ke(e){for(let t=0;t<e.length;t++)D(e,t)||(e[t]=null);return e}function M(e){let t=ce(null);for(let r of ie(e)){var n=g(r,2);let i=n[0],a=n[1];D(e,i)&&(t[i]=he(a)?ke(a):a&&typeof a==`object`&&a.constructor===Object?M(a):a)}return t}function Ae(e){switch(typeof e){case`string`:return e;case`number`:return we(e);case`boolean`:return Te(e);case`bigint`:return Ee?Ee(e):`0`;case`symbol`:return E?E(e):`Symbol()`;case`undefined`:return De(e);case`function`:case`object`:{if(e===null)return De(e);let t=e,n=N(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:De(e)}return De(e)}default:return De(e)}}function N(e,t){for(;e!==null;){let n=se(e,t);if(n){if(n.get)return A(n.get);if(typeof n.value==`function`)return A(n.value)}e=oe(e)}function n(){return null}return n}function je(e,t){for(;e!==null;){let n=se(e,t);if(n)return n.get?A(n.get):null;e=oe(e)}return null}function Me(e){try{return O(e,``),!0}catch{return!1}}var Ne=b(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Pe=b(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),Fe=b([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Ie=b([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Le=b(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Re=b([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),ze=b([`#text`]),Be=b(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Ve=b(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),He=b(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),Ue=b([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),We=x(/{{[\w\W]*|^[\w\W]*}}/g),Ge=x(/<%[\w\W]*|^[\w\W]*%>/g),Ke=x(/\${[\w\W]*/g),qe=x(/^data-[\-\w.\u00B7-\uFFFF]+$/),Je=x(/^aria-[\-\w]+$/),Ye=x(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Xe=x(/^(?:\w+script|data):/i),Ze=x(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Qe=x(/^html$/i),$e=x(/^[a-z][.\w]*(-[.\w]+)+$/i),et=x(/<[/\w!]/g),tt=x(/<[/\w]/g),nt=x(/<\/no(script|embed|frames)/i),rt=x(/\/>/i),P={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,processingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},it=b(j({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),at=function(){return typeof window>`u`?null:window},ot=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},st=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},F=function(e,t,n,r){return D(e,t)&&he(e[t])?j(r.base?M(r.base):{},e[t],r.transform):n},ct=function(e,t,n){let r=D(e,t)?e[t]:void 0;return r&&typeof r==`object`?M(r):n()};function lt(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:at(),t=e=>lt(e);if(t.version=`3.4.17`,t.removed=[],!e||!e.document||e.document.nodeType!==P.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript;e.DocumentFragment;let a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter;e.NamedNodeMap===void 0&&(e.NamedNodeMap||e.MozNamedAttrMap),e.HTMLFormElement;let l=e.DOMParser,u=e.trustedTypes,d=s.prototype,f=N(d,`cloneNode`),p=N(d,`remove`),ee=N(d,`removeAttributeNode`),te=N(d,`nextSibling`),m=N(d,`childNodes`),h=N(d,`parentNode`),ne=N(d,`shadowRoot`),re=N(d,`attributes`),g=o&&o.prototype?N(o.prototype,`nodeType`):null,_=o&&o.prototype?N(o.prototype,`nodeName`):null,v=o&&o.prototype?N(o.prototype,`ownerDocument`):null,y=function(e){return g?g(e):e.nodeType},ae=function(e){return _?_(e):e.nodeName},oe=je(d,`namespaceURI`),se=function(e){return oe?oe(e):e.namespaceURI};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let S,C=``,le,we=!1,Te=0,Ee=function(){if(Te>0)throw k(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},E=function(e){Ee(),Te++;try{return S.createHTML(e)}finally{Te--}},De=function(e){Ee(),Te++;try{return S.createScriptURL(e)}finally{Te--}},A=function(){return we||(le=ot(u,i),we=!0),le},Oe=n,ke=Oe.implementation,ut=Oe.createNodeIterator,dt=Oe.createDocumentFragment,ft=Oe.getElementsByTagName,pt=r.importNode,I=st();t.isSupported=typeof ie==`function`&&typeof h==`function`&&ke&&ke.createHTMLDocument!==void 0;let mt=We,ht=Ge,gt=Ke,_t=qe,vt=Je,yt=Xe,bt=Ze,xt=$e,L=Ye,R=null,St=j({},[...Ne,...Pe,...Fe,...Le,...ze]),z=null,Ct=j({},[...Be,...Ve,...He,...Ue]),B=Object.seal(ce(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),V=null,wt=null,H=Object.seal(ce(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Tt=!0,Et=!0,Dt=!1,Ot=!0,U=!1,W=!0,G=!1,kt=!1,At=null,jt=null,Mt=!1,Nt=!1,Pt=!1,Ft=!1,It=!0,Lt=!1,Rt=`user-content-`,zt=!0,Bt=!1,K=null,Vt={},q=null,Ht=j({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),Ut=null,Wt=j({},[`audio`,`video`,`img`,`source`,`image`,`track`]),Gt=null,Kt=j({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),qt=`http://www.w3.org/1998/Math/MathML`,Jt=`http://www.w3.org/2000/svg`,J=`http://www.w3.org/1999/xhtml`,Yt=J,Xt=!1,Zt=null,Qt=j({},[qt,Jt,J],ye),$t=b([`mi`,`mo`,`mn`,`ms`,`mtext`]),en=j({},$t),tn=b([`annotation-xml`]),nn=j({},tn),rn=j({},[`title`,`style`,`font`,`a`,`script`]),an=null,on=[`application/xhtml+xml`,`text/html`],Y=null,sn=null,cn=n.createElement(`form`),ln=function(e){return e instanceof RegExp||e instanceof Function},un=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(sn&&sn===e)return;e&&typeof e==`object`||(e={}),e=M(e),an=on.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Y=an===`application/xhtml+xml`?ye:T,R=F(e,`ALLOWED_TAGS`,St,{transform:Y}),z=F(e,`ALLOWED_ATTR`,Ct,{transform:Y}),Zt=F(e,`ALLOWED_NAMESPACES`,Qt,{transform:ye}),Gt=F(e,`ADD_URI_SAFE_ATTR`,Kt,{transform:Y,base:Kt}),Ut=F(e,`ADD_DATA_URI_TAGS`,Wt,{transform:Y,base:Wt}),q=F(e,`FORBID_CONTENTS`,Ht,{transform:Y}),V=F(e,`FORBID_TAGS`,M({}),{transform:Y}),wt=F(e,`FORBID_ATTR`,M({}),{transform:Y}),Vt=D(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?M(e.USE_PROFILES):e.USE_PROFILES:!1,Tt=e.ALLOW_ARIA_ATTR!==!1,Et=e.ALLOW_DATA_ATTR!==!1,Dt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Ot=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,U=e.SAFE_FOR_TEMPLATES||!1,W=e.SAFE_FOR_XML!==!1,G=e.WHOLE_DOCUMENT||!1,Nt=e.RETURN_DOM||!1,Pt=e.RETURN_DOM_FRAGMENT||!1,Ft=e.RETURN_TRUSTED_TYPE||!1,Mt=e.FORCE_BODY||!1,It=e.SANITIZE_DOM!==!1,Lt=e.SANITIZE_NAMED_PROPS||!1,zt=e.KEEP_CONTENT!==!1,Bt=e.IN_PLACE||!1,L=Me(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Ye,Yt=typeof e.NAMESPACE==`string`?e.NAMESPACE:J,en=ct(e,`MATHML_TEXT_INTEGRATION_POINTS`,()=>j({},$t)),nn=ct(e,`HTML_INTEGRATION_POINTS`,()=>j({},tn));let t=ct(e,`CUSTOM_ELEMENT_HANDLING`,()=>ce(null));if(B=ce(null),D(t,`tagNameCheck`)&&ln(t.tagNameCheck)&&(B.tagNameCheck=t.tagNameCheck),D(t,`attributeNameCheck`)&&ln(t.attributeNameCheck)&&(B.attributeNameCheck=t.attributeNameCheck),D(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(B.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),x(B),U&&(Et=!1),Pt&&(Nt=!0),Vt&&(R=j({},ze),z=ce(null),Vt.html===!0&&(j(R,Ne),j(z,Be)),Vt.svg===!0&&(j(R,Pe),j(z,Ve),j(z,Ue)),Vt.svgFilters===!0&&(j(R,Fe),j(z,Ve),j(z,Ue)),Vt.mathMl===!0&&(j(R,Le),j(z,He),j(z,Ue))),H.tagCheck=null,H.attributeCheck=null,D(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?H.tagCheck=e.ADD_TAGS:he(e.ADD_TAGS)&&(R===St&&(R=M(R)),j(R,e.ADD_TAGS,Y))),D(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?H.attributeCheck=e.ADD_ATTR:he(e.ADD_ATTR)&&(z===Ct&&(z=M(z)),j(z,e.ADD_ATTR,Y))),D(e,`ADD_FORBID_CONTENTS`)&&he(e.ADD_FORBID_CONTENTS)&&(q===Ht&&(q=M(q)),j(q,e.ADD_FORBID_CONTENTS,Y)),zt&&(R[`#text`]=!0),G&&j(R,[`html`,`head`,`body`]),R.table&&(j(R,[`tbody`]),delete V.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=S;S=e.TRUSTED_TYPES_POLICY;try{C=E(``)}catch(e){throw S=t,e}}else e.TRUSTED_TYPES_POLICY===null?(S=void 0,C=``):(S===void 0&&(S=A()),S&&typeof C==`string`&&(C=E(``)));b&&b(e),sn=e},dn=j({},[...Pe,...Fe,...Ie]),fn=j({},[...Le,...Re]),pn=function(e,t,n){return t.namespaceURI===J?e===`svg`:t.namespaceURI===qt?e===`svg`&&(n===`annotation-xml`||en[n]):!!dn[e]},mn=function(e,t,n){return t.namespaceURI===J?e===`math`:t.namespaceURI===Jt?e===`math`&&nn[n]:!!fn[e]},hn=function(e,t,n){return t.namespaceURI===Jt&&!nn[n]||t.namespaceURI===qt&&!en[n]?!1:!fn[e]&&(rn[e]||!dn[e])},gn=function(e){let t=se(e),n=T(ae(e)),r=h(e),i,a;return r&&y(r)===P.element?(i={namespaceURI:se(r)},a=T(ae(r))):(i={namespaceURI:Yt},a=`template`),Zt[t]?t===Jt?pn(n,i,a):t===qt?mn(n,i,a):t===J?hn(n,i,a):!!(an===`application/xhtml+xml`&&Zt[t]):!1},X=function(e){fe(t.removed,{element:e});try{h(e).removeChild(e)}catch{if(p(e),!h(e))throw k(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},_n=function(e,t,n){try{ee(e,t)}catch{try{e.removeAttribute(n)}catch{}}},vn=function(e){xn(e);let t=m(e);t&&w(pe(t),e=>{try{p(e)}catch{}});let n=y(e)===P.element?re(e):null;if(n)for(let t=n.length-1;t>=0;--t){let r=n[t],i=r&&r.name;typeof i==`string`&&_n(e,r,i)}},Z=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}fe(t.removed,{attribute:r||null,from:n});try{r?ee(n,r):n.removeAttribute(e)}catch{try{n.removeAttribute(e)}catch{}}if(e===`is`){if(Nt||Pt)try{X(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},yn=function(e){let t=re(e);if(t)for(let n=t.length-1;n>=0;--n){let r=t[n],i=r&&r.name;typeof i!=`string`||z[Y(i)]||_n(e,r,i)}},bn=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&y(e)===P.element){let t=ne(e);Q(t)&&r.push(t)}let i=m(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},xn=function(e){bn(e,e=>{y(e)===P.element&&yn(e)})},Sn=function(e){let t=[];return bn(e,e=>{t.push(e)},!0),t},Cn=function(e,t){let n=ge();w(Sn(e),e=>{y(e)===P.element&&_e(n,e)}),w(t,e=>{y(e)===P.element&&!ve(n,e)&&yn(e)})},wn=function(e,n){let r=!1;return w(t.removed,t=>{t.element&&(r=r||t.element===e,xn(t.element))}),Cn(e,n),r},Tn=function(e,t){let n=K,r=null,i=()=>(r||(r=ge(),w(t,e=>{_e(r,e)})),r);for(let t=0;;t++){let r=Sn(e),a=[e],o=!1;if(w(r,e=>{y(e)===P.documentFragment?fe(a,e):!o&&!ve(n,e)&&(o=ve(i(),e))}),!o)return;if(t>=8)throw k(`the tree kept changing during in-place sanitization; refusing to return it`);w(a,(t,n)=>{En(t,n>0,e,i())})}},En=function(e,t,n,r){let i=jn(e),a;for(;a=i.nextNode();)ve(r,a)&&!ve(K,a)&&(t&&$(I.uponSanitizeShadowNode,a,null),Hn(a,n),Yn(a,n),Q(a.content)&&Xn(a.content))},Dn=function(e){K&&_e(K,e)},On=function(e,t){return W?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},kn=function(e){W&&bn(e,e=>{let t=y(e);if(t===P.processingInstruction||t===P.comment&&O(tt,e.data)){try{p(e)}catch{}return!1}if(t===P.element){let t=e,n=Y(ae(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&On(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},An=function(e){let t=null,r=null;if(Mt)e=`<remove></remove>`+e;else{let t=be(e,/^[\r\n\t ]+/);r=t&&t[0]}an===`application/xhtml+xml`&&Yt===J&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=S?E(e):e;if(Yt===J)try{t=new l().parseFromString(i,an)}catch{}if(!t||!t.documentElement){t=ke.createDocument(Yt,`template`,null);try{t.documentElement.innerHTML=Xt?C:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),Yt===J?ft.call(t,G?`html`:`body`)[0]:G?t.documentElement:a},jn=function(e){let t=v?v(e):e.ownerDocument;return ut.call(t||e,e,c.SHOW_ELEMENT|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},Mn=function(e){return e=xe(e,mt,` `),e=xe(e,ht,` `),e=xe(e,gt,` `),e},Nn=function(e){Pn(e);let t=e.querySelectorAll?.call(e,`template`);t&&w(t,e=>{Q(e.content)&&Nn(e.content)})},Pn=function(e){e.normalize();let t=v?v(e):e.ownerDocument,n=ut.call(t||e,e,c.SHOW_TEXT|c.SHOW_COMMENT|c.SHOW_CDATA_SECTION|c.SHOW_PROCESSING_INSTRUCTION,null),r=n.nextNode();for(;r;)r.data=Mn(r.data),r=n.nextNode()},Fn=function(e){let t=_?_(e):null;return typeof t!=`string`||Y(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==re(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==g(e)||e.childNodes!==m(e)},Q=function(e){if(!g||typeof e!=`object`||!e)return!1;try{return g(e)===P.documentFragment}catch{return!1}},In=function(e){if(!g||typeof e!=`object`||!e)return!1;try{return typeof g(e)==`number`}catch{return!1}};function $(e,n,r){e.length!==0&&w(e,e=>{e.call(t,n,r,sn)})}let Ln=function(e,t){return!!(W&&e.hasChildNodes()&&!In(e.firstElementChild)&&O(et,e.textContent)&&O(et,e.innerHTML)||W&&it[t]&&y(e)===P.element&&se(e)===J&&(In(e.firstElementChild)||typeof e.textContent==`string`&&O(et,e.textContent))||e.nodeType===P.processingInstruction||W&&e.nodeType===P.comment&&O(tt,e.data))},Rn=function(e,t){return e instanceof RegExp?O(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},zn=function(e,t,n){if(!V[t]&&Gn(t)&&Rn(B.tagNameCheck,t))return!1;if(zt&&!q[t]&&!q[T(t)]){let t=h(e),r=m(e);if(r&&t){let i=r.length;for(let a=i-1;a>=0;--a){let i=e===n?f(r[a],!0):r[a];t.insertBefore(i,te(e))}}}return X(e),!0},Bn=function(e,t,n,r){return e.length===0?t:t===n||t===r?M(t):t},Vn=function(e,t){return e===t||h(e)!==null?!1:(Bt&&xn(e),!0)},Hn=function(e,n){if(Dn(e),$(I.beforeSanitizeElements,e,null),Vn(e,n))return!0;if(Fn(e))return X(e),!0;let r=Y(ae(e));if(R=Bn(I.uponSanitizeElement,R,St,At),$(I.uponSanitizeElement,e,{tagName:r,allowedTags:R}),Vn(e,n))return!0;if(Ln(e,r))return X(e),!0;if(V[r]||!(H.tagCheck instanceof Function&&H.tagCheck(r))&&!R[r]){let t=zn(e,r,n);return t===!1&&($(I.afterSanitizeElements,e,null),Vn(e,n))?!0:t}if(y(e)===P.element&&!gn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&O(nt,e.innerHTML))return X(e),!0;if(U&&e.nodeType===P.text){let n=Mn(e.textContent);e.textContent!==n&&(fe(t.removed,{element:e.cloneNode()}),e.textContent=n)}return $(I.afterSanitizeElements,e,null),Vn(e,n)},Un=function(e,t,r){if(wt[t]||On(t,e)||It&&(t===`id`||t===`name`)&&(r in n||r in cn))return!1;let i=z[t]||H.attributeCheck instanceof Function&&H.attributeCheck(t,e);return Et&&O(_t,t)||Tt&&O(vt,t)?!0:i?Gt[t]||O(L,xe(r,bt,``))||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&Se(r,`data:`)===0&&Ut[e]||Dt&&!O(yt,xe(r,bt,``))?!0:!r:Gn(e)&&Rn(B.tagNameCheck,e)&&Rn(B.attributeNameCheck,t,e)||t===`is`&&B.allowCustomizedBuiltInElements&&Rn(B.tagNameCheck,r)},Wn=j({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),Gn=function(e){return!Wn[T(e)]&&O(xt,e)},Kn=function(e,t,n,r){if(S&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return E(r);case`TrustedScriptURL`:return De(r)}return r},qn=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!Fn(e)||(X(e),!1)}catch{return Z(t,e),!1}},Jn=function(e,t){return W&&O(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,t)?!0:T(e)===`attributename`&&be(t,`href`)!==null},Yn=function(e,n){if($(I.beforeSanitizeAttributes,e,null),Vn(e,n))return;let r=e.attributes;if(!r||Fn(e))return;z=Bn(I.uponSanitizeAttribute,z,Ct,jt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:z,forceKeepAttr:void 0},a=r.length,o=Y(e.nodeName);for(;a--;){let n=r[a],s=n.name,c=n.namespaceURI,l=n.value,u=Y(s),d=l,f=s===`value`?d:Ce(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(I.uponSanitizeAttribute,e,i),f=i.attrValue,Lt&&(u===`id`||u===`name`)&&Se(f,Rt)!==0&&(Z(s,e,n),f=Rt+f,p=!0),Jn(s,f)?Z(s,e,n):i.forceKeepAttr||(i.keepAttr?!Ot&&O(rt,f)?Z(s,e,n):(U&&(f=Mn(f)),Un(o,u,f)?(f=Kn(o,u,c,f),f!==d&&qn(e,s,c,f)&&p&&de(t.removed)):Z(s,e,n)):Z(s,e,n))}$(I.afterSanitizeAttributes,e,null),Vn(e,n)},Xn=function(e){let t=null,n=jn(e);for($(I.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(I.uponSanitizeShadowNode,t,null),Hn(t,e),Yn(t,e),Q(t.content)&&Xn(t.content),y(t)===P.element){let e=ne(t);Q(e)&&(Zn(e),Xn(e))}U&&Pn(e),$(I.afterSanitizeShadowDOM,e,null)},Zn=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){Xn(e.shadow);continue}let n=e.node,r=y(n)===P.element,i=m(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=_?_(n):null;if(typeof e==`string`&&Y(e)===`template`){let e=n.content;Q(e)&&t.push({node:e,shadow:null})}}if(r){let e=ne(n);Q(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(Xt=!e,Xt&&(e=`<!-->`),typeof e!=`string`&&!In(e)&&(e=Ae(e),typeof e!=`string`))throw k(`dirty is not a string, aborting`);if(!t.isSupported)return e;kt?(R=At,z=jt):un(n),(I.uponSanitizeElement.length>0||I.uponSanitizeAttribute.length>0)&&(R=M(R)),I.uponSanitizeAttribute.length>0&&(z=M(z)),t.removed=[];let c=Bt&&typeof e!=`string`&&In(e),l=[],u=K;if(c){kn(e);let t=ae(e);if(typeof t==`string`){let n=Y(t);if(!R[n]||V[n])throw vn(e),k(`root node is forbidden and cannot be sanitized in-place`)}if(Fn(e))throw vn(e),k(`root node is clobbered and cannot be sanitized in-place`);l=Sn(e),K=ge()}else if(In(e))i=An(`<!---->`),a=i.ownerDocument.importNode(e,!0),a.nodeType===P.element&&a.nodeName===`BODY`||a.nodeName===`HTML`?i=a:i.appendChild(a),Zn(i);else{if(!Nt&&!U&&!G&&e.indexOf(`<`)===-1)return S&&Ft?E(e):e;if(i=An(e),!i)return Nt?null:Ft?C:``}i&&Mt&&X(i.firstChild);let d=c?e:i;try{c&&Zn(e);let t=jn(d);for(;o=t.nextNode();)Hn(o,d),Yn(o,d),Q(o.content)&&Xn(o.content);c&&Tn(e,l)}catch(t){throw c&&(vn(e),wn(e,l)),t}finally{K=u}if(c){if(wn(e,l))throw k(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return U&&Nn(e),e}if(Nt){if(U&&Nn(i),Pt)for(s=dt.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(z.shadowroot||z.shadowrootmode)&&(s=pt.call(r,s,!0)),s}let f=G?i.outerHTML:i.innerHTML;return G&&R[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&O(Qe,i.ownerDocument.doctype.name)&&(f=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+f),U&&(f=Mn(f)),S&&Ft?E(f):f},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};un(e),kt=!0,At=R,jt=z},t.clearConfig=function(){sn=null,kt=!1,At=null,jt=null,S=le,C=``},t.isValidAttribute=function(e,t,n){sn||un({});let r=Y(e),i=Y(t);return typeof n==`string`&&(Jn(t,n)||!Ot&&O(rt,n))?!1:Un(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&D(I,e)&&fe(I[e],t)},t.removeHook=function(e,t){if(D(I,e)){if(t!==void 0){let n=ue(I[e],t);return n===-1?void 0:me(I[e],n,1)[0]}return de(I[e])}},t.removeHooks=function(e){D(I,e)&&(I[e]=[])},t.removeAllHooks=function(){I=st()},t}var ut=lt(),dt=e=>e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),ft={WHOLE_DOCUMENT:!0,USE_PROFILES:{html:!0,svg:!0,svgFilters:!0,mathMl:!0},ADD_TAGS:[`use`],ADD_ATTR:[`target`,`rel`,`download`],FORBID_TAGS:[`script`,`iframe`,`object`,`embed`,`base`,`form`,`link`],FORBID_ATTR:[`srcdoc`]},pt=e=>e||globalThis.document||null,I=e=>/[A-Za-z0-9_-]/.test(e),mt=(e,t)=>{let n=t+1,r=e[n]||``;if(!r)return{value:``,nextIndex:n};if(r===`\r`||r===`
`||r===`\f`)return r===`\r`&&e[n+1]===`
`&&(n+=1),{value:``,nextIndex:n+1};let i=``;for(;n<e.length&&i.length<6&&/[0-9a-f]/i.test(e[n]||``);)i+=e[n],n+=1;if(i){/\s/.test(e[n]||``)&&(n+=1);let t=Number.parseInt(i,16);return{value:t===0||t>1114111?`�`:String.fromCodePoint(t),nextIndex:n}}return{value:r,nextIndex:n+1}},ht=e=>{let t=``,n=``,r=0;for(;r<e.length;){let i=e[r]||``;if(n){if(t+=i,i===`\\`){t+=e[r+1]||``,r+=2;continue}i===n&&(n=``),r+=1;continue}if(i===`/`&&e[r+1]===`*`){let t=e.indexOf(`*/`,r+2);r=t<0?e.length:t+2;continue}if(i===`"`||i===`'`){n=i,t+=i,r+=1;continue}if(i===`\\`){let n=mt(e,r);t+=n.value,r=n.nextIndex;continue}let a=i.charCodeAt(0);t+=a<32&&i!==`	`&&i!==`
`&&i!==`\r`?` `:i,r+=1}return t},gt=/^data:(?:image\/(?:avif|bmp|gif|jpeg|png|webp|x-icon)|font\/(?:collection|otf|sfnt|ttf|woff2?)|application\/(?:font-sfnt|font-woff|vnd\.ms-fontobject|x-font-opentype|x-font-ttf|x-font-woff));/i,_t=e=>{let t=/^data:image\/svg\+xml(?:;charset=[A-Za-z0-9._-]+)?,([\s\S]*)$/i.exec(e);if(!t||t[1].length>1048576)return!1;let n;try{n=decodeURIComponent(t[1])}catch{return!1}if(!/^\s*<svg(?:\s|>)/i.test(n)||/<\/?(?:script|style|foreignObject|iframe|object|embed|form|link)\b/i.test(n)||/<!\s*(?:doctype|entity)\b/i.test(n)||/\son[a-z0-9_-]+\s*=/i.test(n)||/@import\b/i.test(n)||/url\s*\(\s*(?!["']?#)/i.test(n))return!1;for(let e of n.matchAll(/\s(?:href|xlink:href|src)\s*=\s*(["'])([\s\S]*?)\1/gi)){let t=yt(e[2]||``);if(!/^#[A-Za-z0-9_.:-]+$/.test(t)&&!gt.test(t))return!1}return!0},vt=e=>{let t=``;for(let n of e){let e=n.charCodeAt(0);e<=32||e>=127&&e<=159||(t+=n)}return t.trim()},yt=vt,bt=/^data:(?:image\/(?:avif|bmp|gif|jpeg|png|webp|x-icon)|audio\/[a-z0-9.+-]+|video\/[a-z0-9.+-]+|text\/vtt)(?:;[^,]*)?,/i,xt=e=>{let t=vt(e);return t?t.startsWith(`#`)||/^blob:/i.test(t)?!0:bt.test(t):!1},L=(e,t,n={})=>{if(!e.hasAttribute(t))return;let r=vt(e.getAttribute(t)||``);(n.fragmentOnly?/^#[A-Za-z0-9_.:-]+$/.test(r):xt(r))?e.setAttribute(t,r):e.removeAttribute(t)},R=e=>{let t=e.trim(),n=t[0];return(n===`"`||n===`'`)&&t[t.length-1]===n&&(t=t.slice(1,-1).trim()),vt(t)},St=e=>{let t=R(e);return t?t.startsWith(`#`)||/^blob:/i.test(t)?!0:gt.test(t)||_t(t):!1},z=(e,t)=>{let n=``;for(let r=t;r<e.length;r+=1){let t=e[r]||``;if(n)t===`\\`?r+=1:t===n&&(n=``);else if(t===`"`||t===`'`)n=t;else if(t===`)`)return r}return-1},Ct=e=>{let t=!1,n=!1,r=``,i=0;for(;i<e.length;){let a=e[i]||``;if(r){if(a===`\\`){i+=2;continue}a===r&&(r=``),i+=1}else if(a===`/`&&e[i+1]===`*`){let t=e.indexOf(`*/`,i+2);i=t<0?e.length:t+2}else if(a===`"`||a===`'`)r=a,i+=1;else if(a===`\\`)i+=2;else{if(a===`@`&&e.slice(i+1,i+7).toLowerCase()===`import`){let n=e[i+7]||``;n&&I(n)||(t=!0)}if(e.slice(i,i+3).toLowerCase()===`url`&&!I(e[i-1]||``)){let t=i+3;for(;/\s/.test(e[t]||``);)t+=1;e[t]===`(`&&(n=!0)}i+=1}}return{hasImport:t,hasUrl:n}},B=e=>{let t=Ct(ht(e)),n=Ct(e);if(t.hasImport||t.hasUrl&&!n.hasUrl)return``;if(!n.hasUrl)return e;let r=``,i=``,a=0;for(;a<e.length;){let t=e[a]||``;if(i){if(r+=t,t===`\\`){r+=e[a+1]||``,a+=2;continue}t===i&&(i=``),a+=1}else if(t===`"`||t===`'`)i=t,r+=t,a+=1;else if(t===`/`&&e[a+1]===`*`){let t=e.indexOf(`*/`,a+2);if(t<0){r+=e.slice(a);break}r+=e.slice(a,t+2),a=t+2}else if(t===`\\`)r+=t,r+=e[a+1]||``,a+=2;else{if(e.slice(a,a+3).toLowerCase()===`url`&&!I(e[a-1]||``)){let t=a+3;for(;/\s/.test(e[t]||``);)t+=1;if(e[t]===`(`){let n=z(e,t+1);if(n<0)return``;let i=e.slice(t+1,n);r+=St(i)?e.slice(a,n+1):`none`,a=n+1;continue}}r+=t,a+=1}}return r},V=e=>{let t=e.defaultView;if(!t)return null;let n=ut(t);return n.isSupported?(n.addHook(`afterSanitizeElements`,e=>{let t=e;if(t.localName?.toLowerCase()!==`style`)return;let n=B(t.textContent||``);n?t.textContent=n:t.remove()}),n.addHook(`afterSanitizeAttributes`,e=>{let t=e,n=t.localName?.toLowerCase();if(n===`a`&&(t.getAttribute(`target`)||``).trim().toLowerCase()===`_blank`&&t.setAttribute(`rel`,`noopener noreferrer`),(n===`a`||n===`area`)&&t.removeAttribute(`ping`),t.hasAttribute(`srcset`)&&t.removeAttribute(`srcset`),[`img`,`audio`,`video`,`source`,`track`,`input`].includes(n||``)&&L(t,`src`),n===`video`&&L(t,`poster`),t.hasAttribute(`background`)&&L(t,`background`),t.namespaceURI===`http://www.w3.org/2000/svg`&&n!==`a`){let e=n===`use`||n===`mpath`;L(t,`href`,{fragmentOnly:e}),L(t,`xlink:href`,{fragmentOnly:e})}if(t.hasAttribute(`style`)){let e=B(t.getAttribute(`style`)||``);e?t.setAttribute(`style`,e):t.removeAttribute(`style`)}}),n):null},wt=`<meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />`,H=(e,t)=>{let n=pt(t),r=n?V(n):null;return r?`<!doctype html>\n${String(r.sanitize(e,ft)).replace(`<head>`,`<head>\n  ${wt}`)}`:`<!doctype html>
<html lang="en"><head><meta charset="utf-8" /></head><body></body></html>`},Tt=e=>{let t=e.createElement(`html`);t.lang=`en`;let n=e.createElement(`head`),r=e.createElement(`meta`);return r.setAttribute(`charset`,`utf-8`),n.append(r),t.append(n,e.createElement(`body`)),t},Et=e=>{let t=e.querySelector(`:scope > head`);if(!t)return e;if(!t.querySelector(`meta[charset]`)){let n=e.ownerDocument.createElement(`meta`);n.setAttribute(`charset`,`utf-8`),t.prepend(n)}if(!t.querySelector(`meta[name="viewport"]`)){let n=e.ownerDocument.createElement(`meta`);n.setAttribute(`name`,`viewport`),n.setAttribute(`content`,`width=device-width,initial-scale=1`),t.querySelector(`meta[charset]`)?.after(n)}return e},Dt=(t,n)=>{let r=pt(n);if(!r)throw Error(`A browser document is required to build printable DOM.`);let i=V(r);if(!i)return Tt(r);let a=i.sanitize(t,e(e({},ft),{},{RETURN_DOM:!0}));return!a||a.nodeType!==1||a.localName.toLowerCase()!==`html`?Tt(r):Et(a)},Ot=`
  * { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; background: #f2f4f7; color: #172033; font-family: Aptos, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { padding: 24px; }
  .viewer-export-shell { position: relative; min-height: calc(100vh - 48px); overflow: visible; background: #f2f4f7; }
  .viewer-export-content { position: relative; z-index: 1; contain: none; width: 100%; min-height: 100%; overflow: visible; }
  .viewer-export-watermark { position: absolute; inset: 0; pointer-events: none; z-index: 20; background-repeat: repeat; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  .viewer-export-content .file-render,
  .viewer-export-content .file-viewer,
  .viewer-export-content .viewer-stage,
  .viewer-export-content .content,
  .viewer-export-content .pdf-shell,
  .viewer-export-content .pdf-content,
  .viewer-export-content .pdf-viewport,
  .viewer-export-content .pdf-wrapper,
  .viewer-export-content .docx-fit-viewer,
  .viewer-export-content .docx-wrapper,
  .viewer-export-content .docx-canvas-wrapper,
  .viewer-export-content .msdoc-stage,
  .viewer-export-content .msdoc-paged-view,
  .viewer-export-content .code-viewer,
  .viewer-export-content .markdown-viewer,
  .viewer-export-content .email-shell,
  .viewer-export-content .archive-shell,
  .viewer-export-content .eda-shell,
  .viewer-export-content .ebook-shell,
  .viewer-export-content .umd-shell,
  .viewer-export-content .drawing-shell,
  .viewer-export-content .audio-shell,
  .viewer-export-content .cad-shell,
  .viewer-export-content .cad-body,
  .viewer-export-content .cad-canvas-wrap,
  .viewer-export-content .dwg-preview-frame {
    position: relative !important;
    inset: auto !important;
    contain: none !important;
    width: 100% !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: visible !important;
  }
  .viewer-export-content .docx-wrapper {
    display: block !important;
    padding: 0 !important;
    background: transparent !important;
  }
  .viewer-export-content .docx-canvas-wrapper {
    display: block !important;
    padding: 0 !important;
    background: transparent !important;
  }
  .viewer-export-content .docx-print-document {
    display: block !important;
    width: fit-content !important;
    max-width: 100% !important;
    height: auto !important;
    overflow: visible !important;
    margin: 0 auto !important;
  }
  .viewer-export-content .docx-page-frame {
    position: relative !important;
    width: var(--viewer-print-page-width, fit-content) !important;
    height: var(--viewer-print-page-height, auto) !important;
    min-height: var(--viewer-print-page-height, 0) !important;
    max-width: 100% !important;
    margin: 0 auto 18px !important;
    overflow: hidden !important;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: page;
    page-break-after: always;
  }
  .viewer-export-content .docx-canvas-sheet {
    position: relative !important;
    contain: none !important;
    width: var(--viewer-print-page-width, 794px) !important;
    height: var(--viewer-print-page-height, 1123px) !important;
    min-height: var(--viewer-print-page-height, 1123px) !important;
    max-width: 100% !important;
    margin: 0 auto 18px !important;
    overflow: hidden !important;
    box-shadow: none !important;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: page;
    page-break-after: always;
  }
  .viewer-export-content .docx-canvas-sheet > img {
    display: block !important;
    width: 100% !important;
    height: 100% !important;
    max-width: none !important;
    object-fit: fill;
  }
  .viewer-export-content .msdoc-page {
    position: relative !important;
    width: var(--viewer-print-page-width, 794px) !important;
    min-height: var(--viewer-print-page-height, 1123px) !important;
    max-width: 100% !important;
    height: auto !important;
    margin: 0 auto 18px !important;
    overflow: visible !important;
    break-after: page;
    page-break-after: always;
  }
  .viewer-export-content .docx-page-frame:last-child,
  .viewer-export-content .docx-canvas-sheet:last-child,
  .viewer-export-content .msdoc-page:last-child {
    break-after: auto;
    page-break-after: auto;
  }
  .viewer-export-content .docx-page-frame > section.docx {
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: var(--viewer-print-page-width, auto) !important;
    min-height: var(--viewer-print-page-height, auto) !important;
    max-width: none !important;
    margin: 0 auto !important;
    overflow: visible !important;
    transform: none !important;
    box-shadow: none !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .viewer-export-content .msdoc-stage {
    display: block !important;
    padding: 0 !important;
    background: transparent !important;
  }
  .viewer-export-content .msdoc-paged-view {
    display: block !important;
    gap: 0 !important;
    padding: 0 !important;
    background: transparent !important;
  }
  .viewer-export-content .msdoc-page > .msdoc-root {
    margin: 0 auto !important;
    box-shadow: none !important;
    overflow: visible !important;
  }
  .viewer-export-content .pdf-toolbar,
  .viewer-export-content .pdf-nav-pane,
  .viewer-export-content .viewer-actions,
  .viewer-export-content .code-toolbar,
  .viewer-export-content .umd-toolbar,
  .viewer-export-content .drawing-toolbar,
  .viewer-export-content .cad-toolbar {
    display: none !important;
  }
  .viewer-export-content .pdf-content,
  .viewer-export-content .pdf-shell--nav-hidden .pdf-content,
  .viewer-export-content .cad-body.without-layers {
    display: block !important;
    grid-template-columns: none !important;
  }
  .viewer-export-content .pdfViewer { padding: 0 !important; }
  .viewer-export-content .pdfViewer .page {
    margin: 0 auto 16px !important;
    border: 0 !important;
    box-shadow: none !important;
    break-after: page;
    page-break-after: always;
  }
  .viewer-export-content .pdfViewer .page:last-child {
    break-after: auto;
    page-break-after: auto;
  }
  .viewer-export-content .pdf-export-document {
    display: grid;
    justify-items: center;
    gap: 18px;
    padding: 4px 0;
  }
  .viewer-export-content .pdf-export-page {
    width: var(--viewer-print-page-width, auto);
    height: var(--viewer-print-page-height, auto);
    max-width: 100%;
    overflow: hidden;
    background: #ffffff;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: page;
    page-break-after: always;
  }
  .viewer-export-content .pdf-export-page:last-child {
    break-after: auto;
    page-break-after: auto;
  }
  .viewer-export-content .pdf-export-page img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .viewer-export-content .pptx-wrapper {
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    overflow: visible !important;
    transform: none !important;
  }
  .viewer-export-content .pptx-wrapper .slide {
    margin: 0 auto 18px !important;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: page;
    page-break-after: always;
    box-shadow: none !important;
  }
  .viewer-export-content .pptx-wrapper .slide:last-child {
    break-after: auto;
    page-break-after: auto;
  }
  .viewer-export-content .ofd-stage {
    padding: 0 !important;
    overflow: visible !important;
  }
  .viewer-export-content .ofd-page,
  .viewer-export-content .drawing-svg,
  .viewer-export-content .cad-canvas-wrap,
  .viewer-export-content .dwg-preview-frame {
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: page;
    page-break-after: always;
    box-shadow: none !important;
  }
  .viewer-export-content .ofd-page:last-child,
  .viewer-export-content .drawing-svg:last-child,
  .viewer-export-content .cad-canvas-wrap:last-child,
  .viewer-export-content .dwg-preview-frame:last-child {
    break-after: auto;
    page-break-after: auto;
  }
  .viewer-export-content .code-area {
    overflow: visible !important;
    white-space: pre-wrap !important;
    word-break: break-word !important;
  }
  .viewer-export-content .umd-body,
  .viewer-export-content .umd-stage-wrap,
  .viewer-export-content .umd-stage {
    display: block !important;
    height: auto !important;
    max-height: none !important;
    overflow: visible !important;
  }
  .viewer-export-content .umd-toc {
    display: none !important;
  }
  img, canvas, svg, video { max-width: 100%; }
  @media print {
    @page { margin: 12mm; }
    html, body { min-height: auto; background: #ffffff; }
    body { padding: 0; }
    .viewer-export-shell,
    .viewer-export-content {
      min-height: 0;
      overflow: visible;
      background: #ffffff;
    }
    .viewer-export-content .docx-print-document {
      width: auto !important;
      max-width: none !important;
      margin: 0 !important;
    }
    .viewer-export-content .pdf-export-document {
      display: block;
      padding: 0;
    }
    .viewer-export-content .pdf-export-page {
      width: var(--viewer-print-page-width, auto) !important;
      height: var(--viewer-print-page-height, auto) !important;
      max-width: none !important;
      margin: 0;
      overflow: hidden;
      box-shadow: none;
    }
    .viewer-export-content .docx-page-frame {
      width: var(--viewer-print-page-width, auto) !important;
      height: var(--viewer-print-page-height, auto) !important;
      min-height: var(--viewer-print-page-height, 0) !important;
      max-width: none !important;
      margin: 0 !important;
      overflow: hidden !important;
    }
    .viewer-export-content .docx-canvas-sheet {
      contain: none !important;
      width: var(--viewer-print-page-width, 794px) !important;
      height: var(--viewer-print-page-height, 1123px) !important;
      min-height: var(--viewer-print-page-height, 1123px) !important;
      max-width: none !important;
      margin: 0 !important;
      overflow: hidden !important;
      box-shadow: none !important;
    }
    .viewer-export-content .msdoc-page {
      width: var(--viewer-print-page-width, 794px) !important;
      min-height: var(--viewer-print-page-height, 1123px) !important;
      max-width: none !important;
      margin: 0 !important;
      overflow: visible !important;
    }
    .viewer-export-content .docx-page-frame > section.docx,
    .viewer-export-content .msdoc-page > .msdoc-root {
      width: var(--viewer-print-page-width, 100%) !important;
      max-width: none !important;
      border: 0 !important;
    }
    .viewer-export-content .pptx-wrapper .slide,
    .viewer-export-content .ofd-page,
    .viewer-export-content .drawing-svg,
    .viewer-export-content .cad-canvas-wrap,
    .viewer-export-content .dwg-preview-frame {
      box-shadow: none !important;
    }
  }
`,U=e=>{let t=pt(e);return t?Array.from(t.querySelectorAll(`style, link[rel="stylesheet"]`)).map(e=>{if(e.localName.toLowerCase()===`style`)return`<style>${e.textContent||``}</style>`;let t=e;try{let e=Array.from(t.sheet?.cssRules||[]).map(e=>e.cssText).join(`
`);return e?`<style data-viewer-inlined-stylesheet>${e}</style>`:``}catch{return``}}).filter(Boolean).join(`
`):``},W=({contentHtml:t,includeDocumentStyles:n=!0,printStyle:r=``,title:i,watermarkInlineStyle:a=``,mask:o=null,documentRef:s})=>{let c=a?`<div class="viewer-export-watermark" style="${dt(a)}"></div>`:``,l=d(o),u=l?e(e({},l),{},{regions:l.regions?.filter(e=>e.pageIndex===void 0),stamps:l.stamps?.filter(e=>e.pageIndex===void 0)}):null,te=f(u),m=ee(t,l),h=n?U(s):``,ne=r?`<style data-viewer-print-style>${r}</style>`:``,re=l?`<style data-viewer-print-mask-style>${p}</style>`:``;return`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${dt(i)}</title>
  ${h}
  <style>${Ot}</style>
  ${re}
</head>
<body>
  <main class="viewer-export-shell">
    <div class="viewer-export-content">${m}</div>
    ${te}
    ${c}
  </main>
  ${ne}
</body>
</html>`},G=e=>H(W(e),e.documentRef),kt=e=>Dt(W(e),e.documentRef),At=function(){var e=t(function*({source:e,mode:t=`export`,title:n,adapter:a=null,watermarkInlineStyle:s=``,mask:c=null}){let l={mode:t,title:n},f=a?.toHtml,p=d(c);if(f){yield u(e,a);let t=yield o(yield f(l)),r=yield i(a,l);return{contentHtml:t,includeDocumentStyles:a.includeDocumentStyles!==!1,printStyle:r,title:n,watermarkInlineStyle:s,mask:p,documentRef:e.ownerDocument}}yield u(e,a);let ee=e.cloneNode(!0);ee.querySelectorAll(`.viewer-watermark`).forEach(e=>e.remove()),r(e,ee);let te=yield i(a,l);return{contentHtml:yield o(ee.innerHTML),printStyle:te,title:n,watermarkInlineStyle:s,mask:p,documentRef:e.ownerDocument}});return function(t){return e.apply(this,arguments)}}(),jt=function(){var e=t(function*(e){return G(yield At(e))});return function(t){return e.apply(this,arguments)}}(),Mt=function(){var e=t(function*(e){return kt(yield At(e))});return function(t){return e.apply(this,arguments)}}();export{kt as buildExportDomDocument,G as buildExportHtmlDocument,Mt as buildFileViewerRenderedDomDocument,jt as buildFileViewerRenderedHtmlDocument,U as collectDocumentStyles,o as inlineFileViewerBlobUrlsInHtml,u as prepareFileViewerRenderedContentForSnapshot,r as replaceFileViewerCanvasWithImages,i as resolveFileViewerPrintStyle,Dt as sanitizeFileViewerExportDocumentDom,H as sanitizeFileViewerExportDocumentHtml,a as triggerFileViewerBlobDownload,c as triggerFileViewerUrlDownload,n as waitForFileViewerImages,l as waitForFileViewerNextPaint,s as waitForFileViewerPrintWindowReady};