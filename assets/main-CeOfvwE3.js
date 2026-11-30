import{An as e,B as t,Bn as n,E as r,Fn as i,G as a,H as o,J as s,Lt as c,Mn as l,O as u,Q as d,U as f,Vt as p,W as m,Wt as h,Yt as g,_n as _,a as v,b as y,en as b,ft as x,gn as S,i as C,m as w,mt as T,n as E,nn as D,o as ee,q as O,r as k,s as A,t as te,tn as j,vn as M,x as N,yn as P,yr as F}from"./SitePreferences-BC94Hf2Z.js";import{A as I,B as ne,C as re,D as ie,E as L,F as R,G as ae,H as z,I as oe,L as se,M as B,N as ce,O as le,P as ue,R as V,S as de,T as fe,U as H,V as pe,W as U,_ as me,a as he,b as ge,c as W,d as _e,f as G,g as K,h as q,i as ve,j as ye,k as be,l as xe,m as Se,n as Ce,o as we,p as J,r as Te,s as Y,t as Ee,u as De,v as Oe,w as ke,x as Ae,y as je,z as Me}from"./src-CYrp4sVp.js";import"./mark-DVDt3y87.js";import{n as Ne,r as Pe,t as Fe}from"./quick-start-lfVlw_uV.js";var Ie={position:`topleft`,enterText:`<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 5V1h4m4 0h4v4m0 4v4H9m-4 0H1V9"/></svg>`,enterTitle:`Enter fullscreen`,exitText:`<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 1v4H1m8-4v4h4m0 4H9v4m-4 0V9H1"/></svg>`,exitTitle:`Exit fullscreen`,container:void 0,pseudo:!1},Le=class extends U{static defaultOptions=Ie;onAdd(e){let t=z(`div`,`leaflet-control-fullscreen leaflet-bar`),n=this._link=z(`a`,``,t);return n.href=`#`,n.setAttribute(`role`,`button`),pe(n),this._target=this.options.container??e.getContainer(),this._fullscreen=!1,this._update(),R(n),V(n,`click`,e=>{ne(e),this.toggle()}),V(document,`fullscreenchange`,this._onFullscreenChange,this),t}onRemove(e){this.setFullscreen(!1),this._setPseudo(!1),se(document,`fullscreenchange`,this._onFullscreenChange,this)}isFullscreen(){return this._fullscreen}toggle(){return this.setFullscreen(!this._fullscreen)}setFullscreen(e){return e===this._fullscreen||(e?this.options.pseudo||!document.fullscreenEnabled?this._setPseudo(!0):this._target.requestFullscreen().catch(()=>this._setPseudo(!0)):this._pseudo?this._setPseudo(!1):document.fullscreenElement===this._target?document.exitFullscreen():this._setFullscreen(!1)),this}_setPseudo(e){this._pseudo=e,this._target.classList.toggle(`leaflet-pseudo-fullscreen`,e),(e?V:se)(document,`keydown`,this._onKeyDown,this),this._setFullscreen(e)}_onKeyDown(e){e.key===`Escape`&&!e.defaultPrevented&&this._setPseudo(!1)}_onFullscreenChange(){this._setFullscreen(document.fullscreenElement===this._target)}_setFullscreen(e){e!==this._fullscreen&&(this._fullscreen=e,this._update(),this._map.fire(e?`enterfullscreen`:`exitfullscreen`))}_update(){let e=this._link,{options:t}=this,n=this._map.translate(this._fullscreen?t.exitTitle:t.enterTitle);e.innerHTML=this._fullscreen?t.exitText:t.enterText,e.title=n,e.setAttribute(`aria-label`,n),this._map.getContainer().classList.toggle(`leaflet-fullscreen-on`,this._fullscreen)}},Re={collapsed:!0,collapseDelay:0,position:`topright`,title:`Layers`,autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction(e,t,n,r){return n<r?-1:+(r<n)}},ze=class extends U{static initHooks=!0;static defaultOptions=Re;constructor(e,t,n){super(n),this._layerControlInputs=new Map,this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,this._needsUpdate=!1;for(let[t,n]of Object.entries(e??{}))this._addLayer(n,t);for(let[e,n]of Object.entries(t??{}))this._addLayer(n,e,!0);this.callInitHooks()}onAdd(e){this._initLayout(),this._update(),this._map=e,e.on(`zoomend`,this._checkDisabledLayers,this);for(let e of this._layers)e.layer.on(`add remove`,this._onLayerChange,this);return this.options.collapsed||e.on(`resize`,this._expandIfNotCollapsed,this),this._container}addTo(e){return super.addTo(e),this._expandIfNotCollapsed()}onRemove(e){e.off(`zoomend`,this._checkDisabledLayers,this);for(let e of this._layers)e.layer.off(`add remove`,this._onLayerChange,this);e.off(`resize`,this._expandIfNotCollapsed,this),e.off(`click`,this.collapse,this)}addBaseLayer(e,t){return this._addLayer(e,t),this._map?this._update():this}addOverlay(e,t){return this._addLayer(e,t,!0),this._map?this._update():this}removeLayer(e){return e.off(`add remove`,this._onLayerChange,this),this._layers=this._layers.filter(t=>t.layer!==e),this._map?this._update():this}expand(){clearTimeout(this._collapseDelayTimeout),this._container.classList.add(`leaflet-control-layers-expanded`),this._needsUpdate&&this._update(),this._section.style.height=``;let e=this._map.getSize().y-(this._container.offsetTop+50);return e<this._section.clientHeight?(this._section.classList.add(`leaflet-control-layers-scrollbar`),this._section.style.height=`${e}px`):this._section.classList.remove(`leaflet-control-layers-scrollbar`),this._checkDisabledLayers(),this}collapse(){return clearTimeout(this._collapseDelayTimeout),this.options.collapseDelay>0?this._collapseDelayTimeout=setTimeout(()=>{this._container.classList.remove(`leaflet-control-layers-expanded`)},this.options.collapseDelay):this._container.classList.remove(`leaflet-control-layers-expanded`),this}_initLayout(){let e=`leaflet-control-layers`,t=this._container=z(`div`,e),n=this.options.collapsed;R(t),oe(t);let r=z(`fieldset`,`${e}-list`);this._section=r;let i=this._layersLink=z(`a`,`${e}-toggle`,t);i.href=`#`,i.title=this._map.translate(this.options.title),i.setAttribute(`role`,`button`),pe(i),r.setAttribute(`aria-label`,i.title),r.tabIndex=-1,V(i,`click`,e=>{e.preventDefault();let t=document.activeElement===i;this._expandSafely(),t&&r.focus()}),n?(this._map.on(`click`,this.collapse,this),V(t,{pointerenter:this._expandSafely,pointerleave(e){e.pointerType!==`touch`&&this.collapse()}},this),V(r,`keydown`,n=>{n.key===`Escape`&&(clearTimeout(this._collapseDelayTimeout),t.classList.remove(`${e}-expanded`),i.focus(),n.preventDefault())})):this.expand(),this._baseLayersList=z(`div`,`${e}-base`,r),this._separator=z(`div`,`${e}-separator`,r),this._overlaysList=z(`div`,`${e}-overlays`,r),t.append(r)}_addLayer(e,t,n){this._map&&e.on(`add remove`,this._onLayerChange,this),this._layers.push({layer:e,name:t,overlay:n}),this.options.sortLayers&&this._layers.sort(((e,t)=>this.options.sortFunction(e.layer,t.layer,e.name,t.name))),this.options.autoZIndex&&e.setZIndex&&(this._lastZIndex++,e.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()}_update(){if(!this._container)return this;if(!this._container.classList.contains(`leaflet-control-layers-expanded`))return this._needsUpdate=!0,this;this._needsUpdate=!1,this._baseLayersList.replaceChildren(),this._overlaysList.replaceChildren(),this._layerControlInputs.clear();let e,t,n=0;for(let r of this._layers)this._addItem(r),t||=r.overlay,e||=!r.overlay,n+=+!r.overlay;return this.options.hideSingleBase&&(e&&=n>1,this._baseLayersList.style.display=e?``:`none`),this._separator.style.display=t&&e?``:`none`,this._checkDisabledLayers(),this}_onLayerChange(e){this._handlingClick||this._update();let t=this._layers.find(t=>t.layer===e.target),n=t.overlay?e.type===`add`?`overlayadd`:`overlayremove`:e.type===`add`?`baselayerchange`:null;n&&this._map.fire(n,t)}_addItem(e){let t=document.createElement(`label`),n=this._map.hasLayer(e.layer),r=document.createElement(`input`);r.type=e.overlay?`checkbox`:`radio`,r.className=`leaflet-control-layers-selector`,r.defaultChecked=n,e.overlay||(r.name=`leaflet-base-layers_${ae(this)}`),this._layerControlInputs.set(r,e.layer),V(r,`click`,this._onInputClick,this);let i=document.createElement(`span`);i.innerHTML=` ${e.name}`;let a=document.createElement(`span`);return t.append(a),a.append(r,i),(e.overlay?this._overlaysList:this._baseLayersList).append(t),t}_onInputClick(){if(this._preventClick)return;let e=new Map;for(let[t,n]of this._layerControlInputs)e.set(n,e.get(n)||t.checked);let t=[],n=[];for(let[r,i]of e)i!==this._map.hasLayer(r)&&(i?t:n).push(r);this._handlingClick=!0;for(let e of n)this._map.removeLayer(e);for(let e of t)this._map.addLayer(e);this._handlingClick=!1;for(let[t,n]of e)if(n!==this._map.hasLayer(t)){this._update();break}}_checkDisabledLayers(){let e=this._map.getZoom();for(let[t,n]of this._layerControlInputs){let r=n.options;t.disabled=r.minZoom!==void 0&&e<r.minZoom||r.maxZoom!==void 0&&e>r.maxZoom}}_expandIfNotCollapsed(){return this._map&&!this.options.collapsed&&this.expand(),this}_expandSafely(){let e=this._section;this._preventClick=!0,V(e,`click`,Me),this.expand(),setTimeout(()=>{se(e,`click`,Me),this._preventClick=!1})}},Be={position:`bottomleft`,maxWidth:100,metric:!0,imperial:!0,updateWhenIdle:!1},Ve=class extends U{static defaultOptions=Be;onAdd(e){let t=`leaflet-control-scale`,n=z(`div`,t),r=this.options;return this._addScales(r,`${t}-line`,n),e.whenReady(this._update,this),n}getEvents(){return{[this.options.updateWhenIdle?`moveend`:`move`]:this._update}}_addScales(e,t,n){e.metric&&(this._mScale=z(`div`,t,n)),e.imperial&&(this._iScale=z(`div`,t,n))}_update(){let e=this._map,t=e.getSize().y/2,n=e.distance(e.containerPointToLatLng([0,t]),e.containerPointToLatLng([this.options.maxWidth,t]));this._updateScales(n)}_updateScales(e){this.options.metric&&e&&this._updateMetric(e),this.options.imperial&&e&&this._updateImperial(e)}_updateMetric(e){let t=this._getRoundNum(e),n=t<1e3?`${t} m`:`${t/1e3} km`;this._updateScale(this._mScale,n,t/e)}_updateImperial(e){let t=e*3.2808399,n=t>5280,r=n?t/5280:t,i=this._getRoundNum(r);this._updateScale(this._iScale,`${i} ${n?`mi`:`ft`}`,i/r)}_updateScale(e,t,n){e.style.width=`${Math.round(this.options.maxWidth*n)}px`,e.textContent=t}_getRoundNum(e){let t=e<1?Math.floor(Math.log10(e)):`${Math.floor(e)}`.length-1,n=e/10**t;return n=n>=10?10:n>=5?5:n>=3?3:n>=2?2:1,t<0?n/10**-t:n*10**t}},He=class extends be{static wrapLng=void 0;static transformation=new ce(1,0,-1,0);static resolutions=[];static scale(e){let t=this.resolutions,n=Math.min(Math.max(Math.floor(e),0),t.length-2);return(t[n]/t[n+1])**(e-n)/t[n]}static zoom(e){let t=this.resolutions,n=0;for(;n<t.length-2&&t[n+1]*e>=1;)n++;return n+Math.log(t[n]*e)/Math.log(t[n]/t[n+1])}},Ue=class extends I{static projection=ye;static transformation=new ce(1,0,-1,0);static scale(e){return 2**e}static zoom(e){return Math.log(e)/Math.LN2}static distance(e,t){let n=t.lng-e.lng,r=t.lat-e.lat;return Math.sqrt(n*n+r*r)}static infinite=!0},We={iconSize:[12,12],html:!1,bgPos:null,className:`leaflet-div-icon`},Ge=class extends fe{static defaultOptions=We;createIcon(e){let t=e instanceof HTMLDivElement?e:document.createElement(`div`),n=this.options;n.html instanceof Element?t.replaceChildren(n.html):t.innerHTML=n.html===!1?``:n.html;let r=n.bgPos&&new H(n.bgPos);return t.style.backgroundPosition=r?`${-r.x}px ${-r.y}px`:``,this._setIconStyles(t,`icon`),t}createShadow(){return null}},Ke={tolerance:0},qe=/[, ]+/,Je=class extends re{static defaultOptions=Ke;getEvents(){let e=super.getEvents();return e.viewprereset=this._onViewPreReset,e}_onViewPreReset(){this._postponeUpdatePaths=!0}onAdd(e){super.onAdd(e);let t=e=>+getComputedStyle(e._container.parentNode).zIndex||0;e._canvases.push(this),e._canvases.sort((e,n)=>t(n)-t(e)||1-(e._container.compareDocumentPosition(n._container)&2)),this._draw()}onRemove(e){super.onRemove(e),e._canvases=e._canvases.filter(e=>e!==this)}_initContainer(){let e=this._container=document.createElement(`canvas`);this._ctx=e.getContext(`2d`)}_destroyContainer(){cancelAnimationFrame(this._redrawRequest),this._redrawRequest=null,delete this._ctx,super._destroyContainer()}_resizeContainer(){let e=super._resizeContainer(),t=this._ctxScale=window.devicePixelRatio;return this._container.width=t*e.x,this._container.height=t*e.y,e}_updatePaths(){if(!this._postponeUpdatePaths){this._redrawBounds=null;for(let e of Object.values(this._layers))e._update();this._redraw()}}_update(){if(this._map._animatingZoom&&this._bounds)return;let e=this._bounds,t=this._ctxScale;this._ctx.setTransform(t,0,0,t,-e.min.x*t,-e.min.y*t),this.fire(`update`)}_reset(){super._reset(),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())}_initPath(e){this._updateDashArray(e),this._layers[ae(e)]=e,this._append(e._order={layer:e})}_addPath(e){this._requestRedraw(e)}_removePath(e){this._unlink(e._order),delete e._order,delete this._layers[ae(e)],this._requestRedraw(e)}_updatePath(e){this._extendRedrawBounds(e),e._project(),e._update(),this._requestRedraw(e)}_updateStyle(e){this._updateDashArray(e),this._requestRedraw(e)}_updateDashArray(e){e._dashArray=typeof e.options.dashArray==`string`?e.options.dashArray.split(qe).map(e=>Number(e)).filter(e=>!isNaN(e)):e.options.dashArray}_requestRedraw(e){this._map&&(this._extendRedrawBounds(e),this._redrawRequest??=requestAnimationFrame(this._redraw.bind(this)))}_extendRedrawBounds(e){if(e._pxBounds){let t=(+e.options.weight||0)+1;this._redrawBounds??=new ue,this._redrawBounds.extend(e._pxBounds.min.subtract([t,t])),this._redrawBounds.extend(e._pxBounds.max.add([t,t]))}}_redraw(){cancelAnimationFrame(this._redrawRequest),this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null}_clear(){let e=this._redrawBounds;if(e){let t=e.getSize();this._ctx.clearRect(e.min.x,e.min.y,t.x,t.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()}_draw(){let e,t=this._redrawBounds;if(this._ctx.save(),t){let e=t.getSize();this._ctx.beginPath(),this._ctx.rect(t.min.x,t.min.y,e.x,e.y),this._ctx.clip()}this._drawing=!0;for(let n=this._drawFirst;n;n=n.next)e=n.layer,(!t||e._pxBounds?.intersects(t))&&e._updatePath();this._drawing=!1,this._ctx.restore()}_updatePoly(e,t){if(!this._drawing)return;let n=e._parts,r=this._ctx;n.length&&(r.beginPath(),n.forEach(e=>{e.forEach((e,t)=>{r[t?`lineTo`:`moveTo`](e.x,e.y)}),t&&r.closePath()}),this._fillStroke(r,e))}_updateCircle(e){if(!this._drawing||e._empty())return;let{x:t,y:n}=e._point,r=this._ctx,i=Math.max(Math.round(e._pxRadius),1),a=Math.max(Math.round(e._pxRadiusY??i),1);r.beginPath(),a===i?r.arc(t,n,i,0,Math.PI*2):r.ellipse(t,n,i,a,0,0,Math.PI*2),this._fillStroke(r,e)}_fillStroke(e,t){let n=t.options;n.fill&&(e.globalAlpha=n.fillOpacity,e.fillStyle=n.fillColor??n.color,e.fill(n.fillRule||`evenodd`)),n.stroke&&+n.weight!=0&&(e.lineDashOffset=Number(n.dashOffset??0),e.setLineDash(t._dashArray??[]),e.globalAlpha=n.opacity,e.lineWidth=n.weight,e.strokeStyle=n.color,e.lineCap=n.lineCap,e.lineJoin=n.lineJoin,e.stroke())}_layerAt(e,t){let n=this._map.pointerEventToLayerPoint(e);for(let e=this._drawLast;e;e=e.prev){let r=e.layer;if(r.options.interactive&&r._containsPoint(n)&&!(t&&this._map._draggableMoved(r)))return r}}_bringToFront(e){let t=e._order;t?.next&&(this._unlink(t),this._append(t),this._requestRedraw(e))}_bringToBack(e){let t=e._order;t?.prev&&(this._unlink(t),t.prev=null,t.next=this._drawFirst,this._drawFirst.prev=t,this._drawFirst=t,this._requestRedraw(e))}_append(e){e.prev=this._drawLast,e.next=null,this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst??=e}_unlink({prev:e,next:t}){t?t.prev=e:this._drawLast=e,e?e.next=t:this._drawFirst=t}},Ye=d({__name:`LLayerGroup`,props:{options:{type:Object,required:!1}},setup(e){let t=e,n=T(me,null),r=Oe(n),a=i(null);return g(me,r),c(()=>{let e=new L(void 0,t.options);a.value=e,r.setTarget(e),n?.addLayer(e)}),p(()=>{a.value&&n?.removeLayer(a.value),r.clearTarget()}),(e,t)=>j(e.$slots,`default`)}}),Xe=d({__name:`LTooltip`,props:{latlng:[Array,Object],options:Object},setup(e,{slots:t}){let r=e,i=Se(r,()=>new ie(r.options),(e,t)=>(e.bindTooltip(t),()=>{t.remove(),e.getTooltip()===t&&e.unbindTooltip()}));return(e,r)=>n(i)&&t.default?(h(),f(u,{key:0,to:n(i)},[j(e.$slots,`default`)],8,[`to`])):m(``,!0)}}),X=e=>{let t=T(me,null),n=i(null);return c(()=>{let r=e();n.value=r,t?.addControl?.(r)}),p(()=>{n.value&&t?.removeControl?.(n.value)}),n},Ze=d({__name:`LControlLayers`,props:{baseLayers:{type:Object,required:!1},overlays:{type:Object,required:!1},options:{type:Object,required:!1}},setup(e){let t=e;return X(()=>new ze(t.baseLayers,t.overlays,t.options)),(e,t)=>null}}),Qe=d({__name:`LControlScale`,props:{options:{type:Object,required:!1}},setup(e){let t=e;return X(()=>new Ve(t.options)),(e,t)=>null}}),$e=d({__name:`LControlFullscreen`,props:{options:Object},setup(e){let t=e;return X(()=>new Le(t.options)),(e,t)=>null}}),et=d({__name:`LControl`,props:{position:{type:String,required:!1,default:`topright`}},setup(e){let t=e,n=S(),r=i(null);return X(()=>new class extends U{onAdd(){let e=z(`div`,`vueleaflet-control`);return r.value=e,R(e),oe(e),n.default&&w(x(`div`,void 0,n.default()),e),e}onRemove(){r.value&&=(w(null,r.value),null)}}({position:t.position})),p(()=>{r.value&&w(null,r.value)}),(e,t)=>null}}),tt=d({__name:`LIcon`,props:{options:{type:Object,required:!0}},setup(t){let r=e(new fe(t.options));return(e,t)=>j(e.$slots,`default`,{icon:n(r)})}}),nt=d({__name:`LDivIcon`,props:{options:Object},setup(t){let r=e(new Ge(t.options));return(e,t)=>j(e.$slots,`default`,{icon:n(r)})}}),rt=d({__name:`LCanvas`,props:{options:Object},setup(t){let r=e(new Je(t.options));return(e,t)=>j(e.$slots,`default`,{renderer:n(r)})}}),it=d({__name:`LSVG`,props:{options:Object},setup(t){let r=e(new de(t.options));return(e,t)=>j(e.$slots,`default`,{renderer:n(r)})}}),at={class:`demo-controls`},ot=[`aria-label`],st=[`aria-pressed`,`onClick`],ct={"aria-live":`polite`},lt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,ut=d({__name:`GeoJsonZones`,props:{locale:{},translate:{}},setup(e){let t=e,i=(e,n)=>t.locale===`zh-CN`?n:e,c=[{id:`west-end`,name:i(`West End`,`伦敦西区`),sites:12,color:`#126a57`},{id:`south-bank`,name:i(`South Bank`,`南岸`),sites:8,color:`#a54418`},{id:`city`,name:i(`City of London`,`伦敦城`),sites:16,color:`#5144a0`}],u=[[[-.155,51.505],[-.126,51.508],[-.123,51.52],[-.149,51.523],[-.155,51.505]],[[-.127,51.497],[-.097,51.499],[-.099,51.507],[-.109,51.507],[-.126,51.502],[-.127,51.497]],[[-.111,51.511],[-.083,51.507],[-.074,51.518],[-.1,51.524],[-.111,51.511]]],d={type:`FeatureCollection`,features:c.map((e,t)=>({type:`Feature`,id:e.id,properties:e,geometry:{type:`Polygon`,coordinates:[u[t]]}}))},f={translate:t.translate,center:[51.5105,-.116],zoom:12,scrollWheelZoom:!1},p=l(c[0]),m=new Map;function g(e){m.get(p.value.id)?.setStyle({fillOpacity:.22,weight:2}),p.value=e,m.get(e.id)?.setStyle({fillOpacity:.49,weight:3})}let _={style:e=>({color:e?.properties.color,fillOpacity:e?.id===p.value.id?.49:.22,weight:e?.id===p.value.id?3:2}),onEachFeature(e,t){let n=e.properties,r=t;m.set(n.id,r),r.bindTooltip(n.name,{sticky:!0}),r.on(`pointerover`,()=>r.setStyle({fillOpacity:.6})),r.on(`pointerout`,()=>r.setStyle({fillOpacity:p.value.id===n.id?.49:.22})),r.on(`click`,()=>g(n))}};return(e,t)=>(h(),a(r,null,[s(n(K),{id:`geojson-example`,options:f,style:{height:`350px`},role:`region`,"aria-label":i(`London GeoJSON planning zones`,`伦敦 GeoJSON 规划区域地图`)},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:lt}},null,8,[`options`]),s(n(we),{geojson:d,options:_})]),_:1},8,[`aria-label`]),o(`div`,at,[o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":i(`Select a zone`,`选择区域`)},[(h(),a(r,null,b(c,e=>o(`button`,{key:e.id,type:`button`,"aria-pressed":p.value.id===e.id,onClick:t=>g(e)},F(e.name),9,st)),64))],8,ot),o(`p`,ct,[o(`strong`,null,F(p.value.name),1),O(` · `+F(i(`${p.value.sites} sample sites`,`${p.value.sites} 个示例地点`)),1)]),o(`small`,null,F(i(`Illustrative planning zones, not official boundaries.`,`这些规划区域仅供演示，不代表官方边界。`)),1)])],64))}}),dt=`<script setup lang="ts">
import type { GeoJSONOptions, MapOptions, Path } from 'leaflet';
import type { FeatureCollection, Polygon } from 'geojson';
import { ref } from 'vue';
import { LGeojson, LMap, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const areas = [
  {
    id: 'west-end',
    name: t('West End', '伦敦西区'),
    sites: 12,
    color: '#126a57',
  },
  {
    id: 'south-bank',
    name: t('South Bank', '南岸'),
    sites: 8,
    color: '#a54418',
  },
  {
    id: 'city',
    name: t('City of London', '伦敦城'),
    sites: 16,
    color: '#5144a0',
  },
];
const rings: number[][][] = [
  [
    [-0.155, 51.505],
    [-0.126, 51.508],
    [-0.123, 51.52],
    [-0.149, 51.523],
    [-0.155, 51.505],
  ],
  [
    [-0.127, 51.497],
    [-0.097, 51.499],
    [-0.099, 51.507],
    [-0.109, 51.507],
    [-0.126, 51.502],
    [-0.127, 51.497],
  ],
  [
    [-0.111, 51.511],
    [-0.083, 51.507],
    [-0.074, 51.518],
    [-0.1, 51.524],
    [-0.111, 51.511],
  ],
];
const geojson: FeatureCollection<Polygon, (typeof areas)[number]> = {
  type: 'FeatureCollection',
  features: areas.map((properties, index) => ({
    type: 'Feature',
    id: properties.id,
    properties,
    geometry: { type: 'Polygon', coordinates: [rings[index]] },
  })),
};
const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.5105, -0.116],
  zoom: 12,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const selected = ref(areas[0]);
const paths = new Map<string, Path>();

function selectArea(area: (typeof areas)[number]) {
  paths.get(selected.value.id)?.setStyle({ fillOpacity: 0.22, weight: 2 });
  selected.value = area;
  paths.get(area.id)?.setStyle({ fillOpacity: 0.49, weight: 3 });
}

const options: GeoJSONOptions = {
  style: (feature) => ({
    color: feature?.properties.color,
    fillOpacity: feature?.id === selected.value.id ? 0.49 : 0.22,
    weight: feature?.id === selected.value.id ? 3 : 2,
  }),
  onEachFeature(feature, layer) {
    const area = feature.properties;
    const path = layer as Path;
    paths.set(area.id, path);
    path.bindTooltip(area.name, { sticky: true });
    path.on('pointerover', () => path.setStyle({ fillOpacity: 0.6 }));
    path.on('pointerout', () =>
      path.setStyle({
        fillOpacity: selected.value.id === area.id ? 0.49 : 0.22,
      })
    );
    path.on('click', () => selectArea(area));
  },
};
<\/script>

<template>
  <LMap
    id="geojson-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t('London GeoJSON planning zones', '伦敦 GeoJSON 规划区域地图')
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LGeojson :geojson="geojson" :options="options" />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Select a zone', '选择区域')"
    >
      <button
        v-for="area in areas"
        :key="area.id"
        type="button"
        :aria-pressed="selected.id === area.id"
        @click="selectArea(area)"
      >
        {{ area.name }}
      </button>
    </div>
    <p aria-live="polite">
      <strong>{{ selected.name }}</strong> ·
      {{ t(\`\${selected.sites} sample sites\`, \`\${selected.sites} 个示例地点\`) }}
    </p>
    <small>{{
      t(
        'Illustrative planning zones, not official boundaries.',
        '这些规划区域仅供演示，不代表官方边界。'
      )
    }}</small>
  </div>
</template>
`,ft={class:`demo-controls`},pt={class:`demo-range`,for:`delivery-radius`},mt={class:`demo-buttons`},ht=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,gt=d({__name:`DeliveryRadius`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u=[51.506,-.111],d={translate:i.translate,center:u,zoom:13,scrollWheelZoom:!1},f=l(u),p=l(850),m=t(()=>({radius:p.value,color:`#19644b`,weight:3,fillOpacity:.23,interactive:!1})),g={draggable:!0,title:c(`Drag the shop pin`,`拖动店铺标记`),alt:c(`Shop location`,`店铺位置`)};function _(e){let{lat:t,lng:n}=e.target.getLatLng();f.value=[t,n]}function v(e){`latlng`in e&&(f.value=[e.latlng.lat,e.latlng.lng])}function y(){f.value=u,p.value=850}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`delivery-example`,options:d,style:{height:`350px`},role:`region`,"aria-label":c(`Shop delivery radius map`,`店铺配送范围地图`),onClick:v},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:ht}},null,8,[`options`]),s(n(_e),{latlng:f.value,options:m.value},null,8,[`latlng`,`options`]),s(n(q),{id:`delivery-shop`,position:f.value,options:g,onDragend:_},null,8,[`position`])]),_:1},8,[`aria-label`]),o(`div`,ft,[o(`label`,pt,[o(`span`,null,[O(F(c(`Delivery radius`,`配送半径`))+` `,1),o(`output`,null,F(p.value)+` `+F(c(`m`,`米`)),1)]),P(o(`input`,{id:`delivery-radius`,"onUpdate:modelValue":t[0]||=e=>p.value=e,type:`range`,min:`200`,max:`1800`,step:`50`},null,512),[[N,p.value,void 0,{number:!0}]])]),o(`div`,mt,[o(`button`,{type:`button`,onClick:y},F(c(`Reset shop and radius`,`重置店铺位置和半径`)),1)]),o(`small`,null,F(c(`Drag the pin or click the map to move the shop. The circle shows straight-line distance, not driving distance.`,`拖动标记或点击地图可移动店铺。圆形表示直线距离，而非驾车距离。`)),1)])],64))}}),_t=`<script setup lang="ts">
import type {
  LeafletPointerEvent,
  MapOptions,
  Marker,
  LatLngTuple,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LCircle, LMap, LMarker, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const initial: LatLngTuple = [51.506, -0.111];
const mapOptions: MapOptions = {
  translate: props.translate,
  center: initial,
  zoom: 13,
  scrollWheelZoom: false,
};
const position = ref<LatLngTuple>(initial);
const radius = ref(850);
const circleOptions = computed(() => ({
  radius: radius.value,
  color: '#19644b',
  weight: 3,
  fillOpacity: 0.23,
  interactive: false,
}));
const markerOptions = {
  draggable: true,
  title: t('Drag the shop pin', '拖动店铺标记'),
  alt: t('Shop location', '店铺位置'),
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function moveFromMarker(event: { target: Marker }) {
  const { lat, lng } = event.target.getLatLng();
  position.value = [lat, lng];
}

function moveFromMap(event: LeafletPointerEvent | MouseEvent) {
  // LMap can forward the native DOM click as well as Leaflet's map event.
  if (!('latlng' in event)) return;
  position.value = [event.latlng.lat, event.latlng.lng];
}

function reset() {
  position.value = initial;
  radius.value = 850;
}
<\/script>

<template>
  <LMap
    id="delivery-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Shop delivery radius map', '店铺配送范围地图')"
    @click="moveFromMap"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LCircle :latlng="position" :options="circleOptions" />
    <LMarker
      id="delivery-shop"
      :position="position"
      :options="markerOptions"
      @dragend="moveFromMarker"
    />
  </LMap>
  <div class="demo-controls">
    <label class="demo-range" for="delivery-radius">
      <span
        >{{ t('Delivery radius', '配送半径') }}
        <output>{{ radius }} {{ t('m', '米') }}</output></span
      >
      <input
        id="delivery-radius"
        v-model.number="radius"
        type="range"
        min="200"
        max="1800"
        step="50"
      />
    </label>
    <div class="demo-buttons">
      <button type="button" @click="reset">
        {{ t('Reset shop and radius', '重置店铺位置和半径') }}
      </button>
    </div>
    <small>{{
      t(
        'Drag the pin or click the map to move the shop. The circle shows straight-line distance, not driving distance.',
        '拖动标记或点击地图可移动店铺。圆形表示直线距离，而非驾车距离。'
      )
    }}</small>
  </div>
</template>
`,vt={class:`demo-controls`},yt={class:`demo-range`,for:`history-opacity`},bt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,xt=d({__name:`HistoricalOverlay`,props:{locale:{},translate:{}},setup(e){let t=e,c=(e,n)=>t.locale===`zh-CN`?n:e,u={translate:t.translate,center:[51.5085,-.111],zoom:13,scrollWheelZoom:!1},d=[[51.497,-.134],[51.52,-.088]],f=l(65),p={opacity:f.value/100,alt:c(`Illustrative historical-style London map`,`伦敦仿历史地图插图`)},m=i();function g(e){m.value=e.target,m.value.setOpacity(f.value/100)}return _(f,e=>m.value?.setOpacity(e/100)),(e,t)=>(h(),a(r,null,[s(n(K),{id:`history-example`,options:u,style:{height:`350px`},role:`region`,"aria-label":c(`Illustrated historical map over modern London`,`叠加仿历史插图的现代伦敦地图`)},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:bt}},null,8,[`options`]),s(n(he),{url:`/london-sketch.svg`,bounds:d,options:p,onAdd:g,onRemove:t[0]||=e=>m.value=void 0}),s(n(et),{position:`topright`},{default:M(()=>[o(`button`,{type:`button`,class:`demo-map-button`,onClick:t[1]||=e=>f.value=0},F(c(`Modern map only`,`仅显示现代地图`)),1)]),_:1})]),_:1},8,[`aria-label`]),o(`div`,vt,[o(`label`,yt,[o(`span`,null,[O(F(c(`Overlay opacity`,`叠加层不透明度`))+` `,1),o(`output`,null,F(f.value)+`%`,1)]),P(o(`input`,{id:`history-opacity`,"onUpdate:modelValue":t[2]||=e=>f.value=e,type:`range`,min:`0`,max:`100`,step:`5`},null,512),[[N,f.value,void 0,{number:!0}]])]),o(`small`,null,F(c(`The overlay is a schematic drawing made for this demo, not an archival map.`,`叠加层为本示例绘制的示意图，并非历史档案地图。`)),1)])],64))}}),St=`<script setup lang="ts">
import type {
  ImageOverlay,
  LatLngBoundsExpression,
  LeafletEvent,
  MapOptions,
} from 'leaflet';
import { ref, shallowRef, watch } from 'vue';
import { LControl, LImageOverlay, LMap, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.5085, -0.111],
  zoom: 13,
  scrollWheelZoom: false,
};
const bounds: LatLngBoundsExpression = [
  [51.497, -0.134],
  [51.52, -0.088],
];
const opacity = ref(65);
const overlayOptions = {
  opacity: opacity.value / 100,
  alt: t('Illustrative historical-style London map', '伦敦仿历史地图插图'),
};
const overlay = shallowRef<ImageOverlay>();
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function captureOverlay(event: LeafletEvent) {
  overlay.value = event.target as ImageOverlay;
  overlay.value.setOpacity(opacity.value / 100);
}

watch(opacity, (value) => overlay.value?.setOpacity(value / 100));
<\/script>

<template>
  <LMap
    id="history-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Illustrated historical map over modern London',
        '叠加仿历史插图的现代伦敦地图'
      )
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LImageOverlay
      url="/london-sketch.svg"
      :bounds="bounds"
      :options="overlayOptions"
      @add="captureOverlay"
      @remove="overlay = undefined"
    />
    <LControl position="topright">
      <button type="button" class="demo-map-button" @click="opacity = 0">
        {{ t('Modern map only', '仅显示现代地图') }}
      </button>
    </LControl>
  </LMap>
  <div class="demo-controls">
    <label class="demo-range" for="history-opacity">
      <span
        >{{ t('Overlay opacity', '叠加层不透明度') }}
        <output>{{ opacity }}%</output></span
      >
      <input
        id="history-opacity"
        v-model.number="opacity"
        type="range"
        min="0"
        max="100"
        step="5"
      />
    </label>
    <small>{{
      t(
        'The overlay is a schematic drawing made for this demo, not an archival map.',
        '叠加层为本示例绘制的示意图，并非历史档案地图。'
      )
    }}</small>
  </div>
</template>
`,Ct={class:`demo-controls`},wt={class:`demo-filters`},Tt=[`value`],Et=[`disabled`],Dt={"aria-live":`polite`},Ot=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,kt=d({__name:`CoffeeMap`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u=[{id:`wifi`,label:`Wi-Fi`},{id:`outdoor`,label:c(`Outdoor seating`,`户外座位`)}],d=[{id:`market`,name:c(`Market Street Coffee`,`市场街咖啡馆`),point:[47.6095,-122.3415],amenities:[`wifi`,`outdoor`]},{id:`pine`,name:c(`Pine & Press`,`松林咖啡馆`),point:[47.613,-122.3374],amenities:[`wifi`]},{id:`harbor`,name:c(`Harbor Roasters`,`港湾烘焙咖啡馆`),point:[47.6063,-122.3398],amenities:[`outdoor`]},{id:`union`,name:c(`Union Espresso`,`联合意式咖啡馆`),point:[47.6091,-122.3307],amenities:[`wifi`]},{id:`garden`,name:c(`Garden Cup`,`花园咖啡馆`),point:[47.615,-122.3339],amenities:[`outdoor`,`wifi`]},{id:`corner`,name:c(`Corner Kettle`,`街角咖啡馆`),point:[47.604,-122.3327],amenities:[]}],p={translate:i.translate,center:[47.6095,-122.336],zoom:14,scrollWheelZoom:!1},m=l([]),g=t(()=>d.filter(e=>m.value.every(t=>e.amenities.includes(t)))),_=d.length;function v(e){let t=document.createElement(`div`),n=document.createElement(`strong`);n.textContent=e.name;let r=u.filter(({id:t})=>e.amenities.includes(t)).map(({label:e})=>e);return t.append(n,document.createElement(`br`),r.join(` · `)||c(`No listed amenities`,`暂无设施信息`)),t}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`coffee-example`,options:p,style:{height:`350px`},role:`region`,"aria-label":c(`Coffee shop map of Seattle`,`西雅图咖啡馆地图`)},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ot}},null,8,[`options`]),s(n(Ye),null,{default:M(()=>[(h(!0),a(r,null,b(g.value,e=>(h(),f(n(q),{id:e.id,key:e.id,position:e.point,options:{title:e.name,alt:e.name}},{default:M(()=>[s(n(G),{options:{content:v(e)}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1})]),_:1},8,[`aria-label`]),o(`div`,Ct,[o(`fieldset`,wt,[o(`legend`,null,F(c(`Filter by amenities`,`按设施筛选`)),1),(h(),a(r,null,b(u,e=>o(`label`,{key:e.id},[P(o(`input`,{"onUpdate:modelValue":t[0]||=e=>m.value=e,type:`checkbox`,value:e.id},null,8,Tt),[[y,m.value]]),O(` `+F(e.label),1)])),64)),o(`button`,{type:`button`,disabled:!m.value.length,onClick:t[1]||=e=>m.value=[]},F(c(`Clear filters`,`清除筛选`)),9,Et)]),o(`p`,Dt,F(c(`Showing ${g.value.length} of ${n(_)} sample cafés`,`显示 ${g.value.length} / ${n(_)} 家示例咖啡馆`)),1),o(`small`,null,F(c(`Click a pin to see the café’s amenities. Names and locations are fictional.`,`点击标记查看咖啡馆设施。名称和位置均为虚构。`)),1)])],64))}}),At=`<script setup lang="ts">
import type { LatLngTuple, MapOptions } from 'leaflet';
import { computed, ref } from 'vue';
import { LLayerGroup, LMap, LMarker, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

type Amenity = 'wifi' | 'outdoor';
const filters: { id: Amenity; label: string }[] = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'outdoor', label: t('Outdoor seating', '户外座位') },
];
const cafes: {
  id: string;
  name: string;
  point: LatLngTuple;
  amenities: Amenity[];
}[] = [
  {
    id: 'market',
    name: t('Market Street Coffee', '市场街咖啡馆'),
    point: [47.6095, -122.3415],
    amenities: ['wifi', 'outdoor'],
  },
  {
    id: 'pine',
    name: t('Pine & Press', '松林咖啡馆'),
    point: [47.613, -122.3374],
    amenities: ['wifi'],
  },
  {
    id: 'harbor',
    name: t('Harbor Roasters', '港湾烘焙咖啡馆'),
    point: [47.6063, -122.3398],
    amenities: ['outdoor'],
  },
  {
    id: 'union',
    name: t('Union Espresso', '联合意式咖啡馆'),
    point: [47.6091, -122.3307],
    amenities: ['wifi'],
  },
  {
    id: 'garden',
    name: t('Garden Cup', '花园咖啡馆'),
    point: [47.615, -122.3339],
    amenities: ['outdoor', 'wifi'],
  },
  {
    id: 'corner',
    name: t('Corner Kettle', '街角咖啡馆'),
    point: [47.604, -122.3327],
    amenities: [],
  },
];
const mapOptions: MapOptions = {
  translate: props.translate,
  center: [47.6095, -122.336],
  zoom: 14,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const selected = ref<Amenity[]>([]);
const visible = computed(() =>
  cafes.filter((cafe) =>
    selected.value.every((filter) => cafe.amenities.includes(filter))
  )
);
const totalCafes = cafes.length;

function popupContent(cafe: (typeof cafes)[number]) {
  // Use text nodes so this example is safe when names come from your own data.
  const content = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = cafe.name;
  const amenities = filters
    .filter(({ id }) => cafe.amenities.includes(id))
    .map(({ label }) => label);
  content.append(
    name,
    document.createElement('br'),
    amenities.join(' · ') || t('No listed amenities', '暂无设施信息')
  );
  return content;
}
<\/script>

<template>
  <LMap
    id="coffee-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Coffee shop map of Seattle', '西雅图咖啡馆地图')"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LLayerGroup>
      <LMarker
        v-for="cafe in visible"
        :id="cafe.id"
        :key="cafe.id"
        :position="cafe.point"
        :options="{ title: cafe.name, alt: cafe.name }"
      >
        <LPopup :options="{ content: popupContent(cafe) }" />
      </LMarker>
    </LLayerGroup>
  </LMap>
  <div class="demo-controls">
    <fieldset class="demo-filters">
      <legend>{{ t('Filter by amenities', '按设施筛选') }}</legend>
      <label v-for="filter in filters" :key="filter.id">
        <input v-model="selected" type="checkbox" :value="filter.id" />
        {{ filter.label }}
      </label>
      <button type="button" :disabled="!selected.length" @click="selected = []">
        {{ t('Clear filters', '清除筛选') }}
      </button>
    </fieldset>
    <p aria-live="polite">
      {{
        t(
          \`Showing \${visible.length} of \${totalCafes} sample cafés\`,
          \`显示 \${visible.length} / \${totalCafes} 家示例咖啡馆\`
        )
      }}
    </p>
    <small>{{
      t(
        'Click a pin to see the café’s amenities. Names and locations are fictional.',
        '点击标记查看咖啡馆设施。名称和位置均为虚构。'
      )
    }}</small>
  </div>
</template>
`,jt={class:`demo-controls`},Mt=[`aria-label`],Nt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Pt=d({__name:`CampusGuide`,props:{locale:{},translate:{}},setup(e){let t=e,i=(e,n)=>t.locale===`zh-CN`?n:e,c={translate:t.translate,center:[51.7585,-1.2605],zoom:16,scrollWheelZoom:!1},l=[[51.75914,-1.26275],[51.7592,-1.25857],[51.75746,-1.25842],[51.75738,-1.26258]];function u(e,t,[n,r],i){let a=document.createElement(`div`),o=document.createElement(`strong`);return o.textContent=e,a.append(o,document.createElement(`br`),t),new je([[n-18e-5,r-3e-4],[n+18e-5,r+3e-4]],{color:i,weight:2,fillOpacity:.45}).bindPopup(a)}let d=new L([u(i(`Alder Hall`,`桤木教学楼`),i(`Teaching · lecture rooms`,`教学 · 阶梯教室`),[51.7587,-1.2618],`#175f46`),u(i(`Fern Studio`,`蕨草工作室`),i(`Teaching · design workshops`,`教学 · 设计工坊`),[51.75805,-1.26065],`#175f46`)]),f=new L([u(i(`Orchard Café`,`果园咖啡馆`),i(`Dining · coffee and snacks`,`餐饮 · 咖啡与小吃`),[51.75853,-1.26005],`#98500f`),u(i(`Common Table`,`共享餐厅`),i(`Dining · food hall`,`餐饮 · 美食广场`),[51.75783,-1.26156],`#98500f`)]),p=new L([u(i(`North Lot`,`北停车场`),i(`Parking · visitor bays`,`停车 · 访客车位`),[51.75892,-1.2593],`#4e4aa2`),u(i(`South Lot`,`南停车场`),i(`Parking · accessible bays`,`停车 · 无障碍车位`),[51.75772,-1.25925],`#4e4aa2`)]),m={[i(`Teaching`,`教学`)]:d,[i(`Dining`,`餐饮`)]:f,[i(`Parking`,`停车`)]:p},g=!1;function _(e){g||(g=!0,e.target.addLayer(d).addLayer(f))}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`campus-example`,options:c,style:{height:`350px`},role:`region`,"aria-label":i(`Fictional campus map with a layer switcher`,`带图层切换器的虚构校园地图`),onLayeradd:_},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Nt}},null,8,[`options`]),s(n(xe),{latlngs:l,options:{color:`#253b32`,weight:2,dashArray:`5 7`,fill:!1,interactive:!1}}),s(n(Ze),{overlays:m,options:{collapsed:!1}})]),_:1},8,[`aria-label`]),o(`div`,jt,[o(`p`,null,F(i(`Use the map’s checkboxes to show or hide teaching, dining, and parking. Click a footprint to see what it represents.`,`使用地图上的复选框来显示或隐藏教学区、餐饮区和停车区。点击建筑区域查看用途。`)),1),o(`ul`,{class:`component-tags`,"aria-label":i(`Layer colors`,`图层颜色`)},[o(`li`,null,F(i(`Green · Teaching`,`绿色 · 教学`)),1),o(`li`,null,F(i(`Amber · Dining`,`琥珀色 · 餐饮`)),1),o(`li`,null,F(i(`Purple · Parking`,`紫色 · 停车`)),1)],8,Mt),o(`small`,null,F(i(`This sample campus and its buildings are fictional.`,`此示例中的校园和建筑均为虚构。`)),1)])],64))}}),Ft=`<script setup lang="ts">
import {
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
  Rectangle,
  LayerGroup,
  type LeafletMap,
} from 'leaflet';
import { LControlLayers, LMap, LPolygon, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.7585, -1.2605],
  zoom: 16,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const boundary: LatLngTuple[] = [
  [51.75914, -1.26275],
  [51.7592, -1.25857],
  [51.75746, -1.25842],
  [51.75738, -1.26258],
];

function building(
  name: string,
  use: string,
  [lat, lng]: LatLngTuple,
  color: string
) {
  const content = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = name;
  content.append(title, document.createElement('br'), use);
  return new Rectangle(
    [
      [lat - 0.00018, lng - 0.0003],
      [lat + 0.00018, lng + 0.0003],
    ],
    { color, weight: 2, fillOpacity: 0.45 }
  ).bindPopup(content);
}

// The Vue layer control accepts ordinary Leaflet layers and layer groups.
const teaching = new LayerGroup([
  building(
    t('Alder Hall', '桤木教学楼'),
    t('Teaching · lecture rooms', '教学 · 阶梯教室'),
    [51.7587, -1.2618],
    '#175f46'
  ),
  building(
    t('Fern Studio', '蕨草工作室'),
    t('Teaching · design workshops', '教学 · 设计工坊'),
    [51.75805, -1.26065],
    '#175f46'
  ),
]);
const dining = new LayerGroup([
  building(
    t('Orchard Café', '果园咖啡馆'),
    t('Dining · coffee and snacks', '餐饮 · 咖啡与小吃'),
    [51.75853, -1.26005],
    '#98500f'
  ),
  building(
    t('Common Table', '共享餐厅'),
    t('Dining · food hall', '餐饮 · 美食广场'),
    [51.75783, -1.26156],
    '#98500f'
  ),
]);
const parking = new LayerGroup([
  building(
    t('North Lot', '北停车场'),
    t('Parking · visitor bays', '停车 · 访客车位'),
    [51.75892, -1.2593],
    '#4e4aa2'
  ),
  building(
    t('South Lot', '南停车场'),
    t('Parking · accessible bays', '停车 · 无障碍车位'),
    [51.75772, -1.25925],
    '#4e4aa2'
  ),
]);
const overlays = {
  [t('Teaching', '教学')]: teaching,
  [t('Dining', '餐饮')]: dining,
  [t('Parking', '停车')]: parking,
};
let initialized = false;

function addDefaultLayers(event: LeafletEvent) {
  if (initialized) return;
  initialized = true; // Adding each group will fire another layeradd event.
  const map = event.target as LeafletMap;
  map.addLayer(teaching).addLayer(dining);
}
<\/script>

<template>
  <LMap
    id="campus-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Fictional campus map with a layer switcher',
        '带图层切换器的虚构校园地图'
      )
    "
    @layeradd="addDefaultLayers"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolygon
      :latlngs="boundary"
      :options="{
        color: '#253b32',
        weight: 2,
        dashArray: '5 7',
        fill: false,
        interactive: false,
      }"
    />
    <LControlLayers :overlays="overlays" :options="{ collapsed: false }" />
  </LMap>
  <div class="demo-controls">
    <p>
      {{
        t(
          'Use the map’s checkboxes to show or hide teaching, dining, and parking. Click a footprint to see what it represents.',
          '使用地图上的复选框来显示或隐藏教学区、餐饮区和停车区。点击建筑区域查看用途。'
        )
      }}
    </p>
    <ul class="component-tags" :aria-label="t('Layer colors', '图层颜色')">
      <li>{{ t('Green · Teaching', '绿色 · 教学') }}</li>
      <li>{{ t('Amber · Dining', '琥珀色 · 餐饮') }}</li>
      <li>{{ t('Purple · Parking', '紫色 · 停车') }}</li>
    </ul>
    <small>{{
      t(
        'This sample campus and its buildings are fictional.',
        '此示例中的校园和建筑均为虚构。'
      )
    }}</small>
  </div>
</template>
`,It={class:`demo-controls`},Lt=[`aria-label`],Rt=[`aria-pressed`,`onClick`],zt={"aria-live":`polite`},Bt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Vt=d({__name:`TrailComparison`,props:{locale:{},translate:{}},setup(e){let t=e,i=(e,n)=>t.locale===`zh-CN`?n:e,c={translate:t.translate,center:[54.579,-3.131],zoom:12,scrollWheelZoom:!1},u=[[54.5961,-3.1388],[54.5934,-3.1358],[54.5892,-3.1332],[54.5852,-3.1305],[54.5814,-3.1307],[54.5772,-3.1325]],d=[...u,[54.5734,-3.1303],[54.5691,-3.1263],[54.5659,-3.1227],[54.5629,-3.1162]],p=[{id:`shore`,name:i(`Lakeside walk`,`湖畔步道`),color:`#176447`,points:u,stops:[{label:i(`Start · Keswick`,`起点 · 凯西克`),index:0},{label:i(`Finish · Lakeside viewpoint`,`终点 · 湖畔观景点`),index:u.length-1}]},{id:`woodland`,name:i(`Woodland extension`,`林地延伸步道`),color:`#5144a0`,points:d,stops:[{label:i(`Start · Keswick`,`起点 · 凯西克`),index:0},{label:i(`Waypoint · Lakeside viewpoint`,`途经 · 湖畔观景点`),index:u.length-1},{label:i(`Finish · Woodland viewpoint`,`终点 · 林地观景点`),index:d.length-1}]}],m=l(p[0]);function g(e){return`${(e.slice(1).reduce((t,n,r)=>t+new B(e[r]).distanceTo(new B(n)),0)/1e3).toFixed(1)} ${i(`km`,`公里`)}`}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`trails-example`,options:c,style:{height:`350px`},role:`region`,"aria-label":i(`Compare two example trails near Derwentwater`,`对比德文特湖附近的两条示例步道`)},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Bt}},null,8,[`options`]),s(n(W),{latlngs:m.value.points,options:{color:m.value.color,weight:5}},null,8,[`latlngs`,`options`]),(h(!0),a(r,null,b(m.value.stops,e=>(h(),f(n(q),{id:`${m.value.id}-${e.index}`,key:`${m.value.id}-${e.index}`,position:m.value.points[e.index],options:{title:e.label,alt:e.label}},{default:M(()=>[s(n(Xe),{options:{content:e.label,direction:`top`}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128)),s(n(Qe),{options:{imperial:!1}})]),_:1},8,[`aria-label`]),o(`div`,It,[o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":i(`Compare routes`,`对比路线`)},[(h(),a(r,null,b(p,e=>o(`button`,{key:e.id,type:`button`,"aria-pressed":e.id===m.value.id,onClick:t=>m.value=e},F(e.name)+` · `+F(g(e.points)),9,Rt)),64))],8,Lt),o(`p`,zt,[o(`strong`,null,F(m.value.name),1),O(` · `+F(g(m.value.points))+` · `+F(i(`${m.value.stops.length} marked stops`,`${m.value.stops.length} 个标记点`)),1)]),o(`small`,null,F(i(`Hover or focus a pin to view its label. Distances follow the sample lines; these are not navigation routes.`,`悬停或聚焦标记可查看标签。距离沿示意线计算，这些路线不用于导航。`)),1)])],64))}}),Ht=`<script setup lang="ts">
import { type LatLngTuple, type MapOptions, LatLng } from 'leaflet';
import { ref } from 'vue';
import {
  LControlScale,
  LMap,
  LMarker,
  LPolyline,
  LTileLayer,
  LTooltip,
} from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [54.579, -3.131],
  zoom: 12,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const shore: LatLngTuple[] = [
  [54.5961, -3.1388],
  [54.5934, -3.1358],
  [54.5892, -3.1332],
  [54.5852, -3.1305],
  [54.5814, -3.1307],
  [54.5772, -3.1325],
];
const extension: LatLngTuple[] = [
  ...shore,
  [54.5734, -3.1303],
  [54.5691, -3.1263],
  [54.5659, -3.1227],
  [54.5629, -3.1162],
];
type Route = {
  id: string;
  name: string;
  color: string;
  points: LatLngTuple[];
  stops: { label: string; index: number }[];
};
const routes: Route[] = [
  {
    id: 'shore',
    name: t('Lakeside walk', '湖畔步道'),
    color: '#176447',
    points: shore,
    stops: [
      { label: t('Start · Keswick', '起点 · 凯西克'), index: 0 },
      {
        label: t('Finish · Lakeside viewpoint', '终点 · 湖畔观景点'),
        index: shore.length - 1,
      },
    ],
  },
  {
    id: 'woodland',
    name: t('Woodland extension', '林地延伸步道'),
    color: '#5144a0',
    points: extension,
    stops: [
      { label: t('Start · Keswick', '起点 · 凯西克'), index: 0 },
      {
        label: t('Waypoint · Lakeside viewpoint', '途经 · 湖畔观景点'),
        index: shore.length - 1,
      },
      {
        label: t('Finish · Woodland viewpoint', '终点 · 林地观景点'),
        index: extension.length - 1,
      },
    ],
  },
];
const route = ref(routes[0]);

function distance(points: LatLngTuple[]) {
  const meters = points
    .slice(1)
    .reduce(
      (total, point, index) =>
        total + new LatLng(points[index]).distanceTo(new LatLng(point)),
      0
    );
  return \`\${(meters / 1000).toFixed(1)} \${t('km', '公里')}\`;
}
<\/script>

<template>
  <LMap
    id="trails-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Compare two example trails near Derwentwater',
        '对比德文特湖附近的两条示例步道'
      )
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolyline
      :latlngs="route.points"
      :options="{ color: route.color, weight: 5 }"
    />
    <LMarker
      v-for="stop in route.stops"
      :id="\`\${route.id}-\${stop.index}\`"
      :key="\`\${route.id}-\${stop.index}\`"
      :position="route.points[stop.index]"
      :options="{ title: stop.label, alt: stop.label }"
    >
      <LTooltip :options="{ content: stop.label, direction: 'top' }" />
    </LMarker>
    <LControlScale :options="{ imperial: false }" />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Compare routes', '对比路线')"
    >
      <button
        v-for="item in routes"
        :key="item.id"
        type="button"
        :aria-pressed="item.id === route.id"
        @click="route = item"
      >
        {{ item.name }} · {{ distance(item.points) }}
      </button>
    </div>
    <p aria-live="polite">
      <strong>{{ route.name }}</strong> · {{ distance(route.points) }} ·
      {{
        t(
          \`\${route.stops.length} marked stops\`,
          \`\${route.stops.length} 个标记点\`
        )
      }}
    </p>
    <small>{{
      t(
        'Hover or focus a pin to view its label. Distances follow the sample lines; these are not navigation routes.',
        '悬停或聚焦标记可查看标签。距离沿示意线计算，这些路线不用于导航。'
      )
    }}</small>
  </div>
</template>
`,Ut={class:`demo-controls`},Wt={class:`demo-buttons`},Gt={class:`demo-range`,for:`bus-time`},Kt={"aria-hidden":`true`},qt=[`value`],Z=60,Jt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Yt=d({__name:`BusPlayback`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u=[{name:c(`Van Ness`,`范内斯站`),point:[37.7751,-122.4193]},{name:c(`Civic Center`,`市政中心站`),point:[37.7792,-122.4137]},{name:c(`Powell Street`,`鲍威尔街站`),point:[37.7841,-122.4077]},{name:c(`Montgomery Street`,`蒙哥马利街站`),point:[37.7891,-122.4011]},{name:c(`Embarcadero`,`内河码头站`),point:[37.7929,-122.3968]}],d=u.map(e=>e.point),m=[{id:`bus-12`,name:c(`Bus 12`,`12 路公交`),offset:0,icon:new ke({color:`#176447`})},{id:`bus-27`,name:c(`Bus 27`,`27 路公交`),offset:18,icon:new ke({color:`#92400e`})}],g=Z/(u.length-1),_={translate:i.translate,center:[37.784,-122.408],zoom:13,scrollWheelZoom:!1},v=l(0),y=l(!1),x=0,S,C=t(()=>m.map(e=>{let t=Math.min((v.value+e.offset)/g,u.length-1),n=Math.min(Math.floor(t),u.length-2),r=t-n,[i,a]=[u[n].point,u[n+1].point],o=[i[0]+(a[0]-i[0])*r,i[1]+(a[1]-i[1])*r],s=t<u.length-1?c(`Next stop: ${u[n+1].name}`,`下一站：${u[n+1].name}`):c(`At the terminus`,`已到终点站`),l=(a[1]-i[1])*Math.cos(i[0]*Math.PI/180),d=Math.atan2(l,a[0]-i[0])*180/Math.PI;return{...e,position:o,status:s,rotation:d}}));function w(e){v.value=Math.min(Z,v.value+(e-(S??e))*.004),S=e,v.value<Z?x=requestAnimationFrame(w):T()}function T(){cancelAnimationFrame(x),S=void 0,y.value=!1}function E(){if(y.value)return T();v.value===Z&&(v.value=0),y.value=!0,x=requestAnimationFrame(w)}function D(e){T(),v.value=e.target.valueAsNumber}return p(T),(e,t)=>(h(),a(r,null,[s(n(K),{id:`bus-example`,options:_,style:{height:`350px`},role:`region`,"aria-label":c(`Simulated bus movement along Market Street`,`市场街公交车模拟运行地图`)},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Jt}},null,8,[`options`]),s(n(W),{latlngs:n(d),options:{color:`#176447`,weight:5,opacity:.8}},null,8,[`latlngs`]),(h(!0),a(r,null,b(C.value,e=>(h(),f(n(q),{key:e.id,id:e.id,position:e.position,options:{title:e.name,alt:e.name,icon:e.icon,rotation:e.rotation}},{default:M(()=>[s(n(G),null,{default:M(()=>[O(F(e.name)+` · `+F(e.status),1)]),_:2},1024)]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1},8,[`aria-label`]),o(`div`,Ut,[o(`div`,Wt,[o(`button`,{type:`button`,onClick:E},F(y.value?c(`Pause`,`暂停`):c(`Play`,`播放`)),1)]),o(`label`,Gt,[o(`span`,null,[O(F(c(`Simulation time`,`模拟时间`))+` `,1),o(`span`,Kt,F(Math.floor(v.value))+` / `+F(Z)+` `+F(c(`s`,`秒`)),1)]),o(`input`,{id:`bus-time`,type:`range`,min:`0`,max:Z,value:Math.floor(v.value),onInput:D},null,40,qt)]),o(`small`,null,F(c(`Two buses follow a sample corridor at 4× speed. Click a bus for its next stop. No live transit data is used.`,`两辆公交车以 4 倍速度沿示例路线运行。点击车辆查看下一站。本示例不使用实时公交数据。`)),1)])],64))}}),Xt=`<script setup lang="ts">
import { DefaultIcon, type LatLngTuple, type MapOptions } from 'leaflet';
import { computed, onBeforeUnmount, ref } from 'vue';
import { LMap, LMarker, LPolyline, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const stops: { name: string; point: LatLngTuple }[] = [
  { name: t('Van Ness', '范内斯站'), point: [37.7751, -122.4193] },
  { name: t('Civic Center', '市政中心站'), point: [37.7792, -122.4137] },
  { name: t('Powell Street', '鲍威尔街站'), point: [37.7841, -122.4077] },
  { name: t('Montgomery Street', '蒙哥马利街站'), point: [37.7891, -122.4011] },
  { name: t('Embarcadero', '内河码头站'), point: [37.7929, -122.3968] },
];
const line = stops.map((stop) => stop.point);
const vehicles = [
  {
    id: 'bus-12',
    name: t('Bus 12', '12 路公交'),
    offset: 0,
    icon: new DefaultIcon({ color: '#176447' }),
  },
  {
    id: 'bus-27',
    name: t('Bus 27', '27 路公交'),
    offset: 18,
    icon: new DefaultIcon({ color: '#92400e' }),
  },
];
const travelTime = 60;
const secondsPerLeg = travelTime / (stops.length - 1);
const mapOptions: MapOptions = {
  translate: props.translate,
  center: [37.784, -122.408],
  zoom: 13,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const time = ref(0);
const playing = ref(false);
let frame = 0;
let previousFrame: number | undefined;

const buses = computed(() =>
  vehicles.map((vehicle) => {
    const progress = Math.min(
      (time.value + vehicle.offset) / secondsPerLeg,
      stops.length - 1
    );
    const leg = Math.min(Math.floor(progress), stops.length - 2);
    const fraction = progress - leg;
    const [a, b] = [stops[leg].point, stops[leg + 1].point];
    const position: LatLngTuple = [
      a[0] + (b[0] - a[0]) * fraction,
      a[1] + (b[1] - a[1]) * fraction,
    ];
    const status =
      progress < stops.length - 1
        ? t(
            \`Next stop: \${stops[leg + 1].name}\`,
            \`下一站：\${stops[leg + 1].name}\`
          )
        : t('At the terminus', '已到终点站');
    const east = (b[1] - a[1]) * Math.cos((a[0] * Math.PI) / 180);
    const rotation = (Math.atan2(east, b[0] - a[0]) * 180) / Math.PI;
    return { ...vehicle, position, status, rotation };
  })
);

function tick(now: number) {
  time.value = Math.min(
    travelTime,
    time.value + (now - (previousFrame ?? now)) * 0.004
  );
  previousFrame = now;
  if (time.value < travelTime) frame = requestAnimationFrame(tick);
  else pause();
}

function pause() {
  cancelAnimationFrame(frame);
  previousFrame = undefined;
  playing.value = false;
}

function togglePlayback() {
  if (playing.value) return pause();
  if (time.value === travelTime) time.value = 0;
  playing.value = true;
  frame = requestAnimationFrame(tick);
}

function seek(event: Event) {
  pause();
  time.value = (event.target as HTMLInputElement).valueAsNumber;
}

onBeforeUnmount(pause);
<\/script>

<template>
  <LMap
    id="bus-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Simulated bus movement along Market Street',
        '市场街公交车模拟运行地图'
      )
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolyline
      :latlngs="line"
      :options="{ color: '#176447', weight: 5, opacity: 0.8 }"
    />
    <LMarker
      v-for="bus in buses"
      :key="bus.id"
      :id="bus.id"
      :position="bus.position"
      :options="{
        title: bus.name,
        alt: bus.name,
        icon: bus.icon,
        rotation: bus.rotation,
      }"
    >
      <LPopup>{{ bus.name }} · {{ bus.status }}</LPopup>
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons">
      <button type="button" @click="togglePlayback">
        {{ playing ? t('Pause', '暂停') : t('Play', '播放') }}
      </button>
    </div>
    <label class="demo-range" for="bus-time">
      <span
        >{{ t('Simulation time', '模拟时间') }}
        <span aria-hidden="true"
          >{{ Math.floor(time) }} / {{ travelTime }} {{ t('s', '秒') }}</span
        ></span
      >
      <input
        id="bus-time"
        type="range"
        min="0"
        :max="travelTime"
        :value="Math.floor(time)"
        @input="seek"
      />
    </label>
    <small>{{
      t(
        'Two buses follow a sample corridor at 4× speed. Click a bus for its next stop. No live transit data is used.',
        '两辆公交车以 4 倍速度沿示例路线运行。点击车辆查看下一站。本示例不使用实时公交数据。'
      )
    }}</small>
  </div>
</template>
`,Zt={class:`demo-controls`},Qt=[`aria-label`],$t=[`aria-pressed`,`onClick`],en=[`aria-label`],tn=[`aria-pressed`,`onClick`],nn={"aria-live":`polite`},rn=440,Q=240,an=76,on=d({__name:`IndoorGuide`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u=[{name:c(`Ground floor`,`一层`),rooms:[{name:c(`Welcome desk`,`服务台`),description:c(`Tickets, information and accessible entry.`,`提供售票、咨询和无障碍入口。`),x:18,y:22,width:130},{name:c(`Main gallery`,`主展厅`),description:c(`Start here for the museum highlights.`,`从这里开始参观博物馆的重点展品。`),x:164,y:22,width:258},{name:c(`Museum shop`,`博物馆商店`),description:c(`Books, prints and gifts.`,`出售书籍、版画和礼品。`),x:18,y:142,width:168},{name:c(`Courtyard café`,`庭院咖啡馆`),description:c(`Seating and refreshments beside the courtyard.`,`庭院旁设有座位，提供饮品和小食。`),x:202,y:142,width:220}]},{name:c(`First floor`,`二层`),rooms:[{name:c(`Design gallery`,`设计展厅`),description:c(`Furniture, posters and industrial design.`,`展出家具、海报与工业设计作品。`),x:18,y:22,width:235},{name:c(`Reading room`,`阅览室`),description:c(`A quiet room for the museum’s reference collection.`,`安静阅读博物馆参考资料的空间。`),x:269,y:22,width:153},{name:c(`Workshop`,`工作坊`),description:c(`Hands-on sessions and school visits.`,`提供动手体验和学校团体参观。`),x:18,y:142,width:210},{name:c(`Print archive`,`版画档案室`),description:c(`Rotating selections from the print collection.`,`定期轮换展出版画藏品。`),x:244,y:142,width:178}]}],d=[[0,0],[Q,rn]],p={translate:i.translate,crs:Ue,center:[Q/2,rn/2],zoom:-1,minZoom:-3,maxZoom:2,zoomSnap:.25,zoomDelta:.5,scrollWheelZoom:!1,attributionControl:!1},m=new Ge({className:``,iconSize:[16,16],iconAnchor:[8,8],popupAnchor:[0,-8],html:`<span aria-hidden="true" style="display:block;width:16px;height:16px;background:#176447;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #176447"></span>`}),g=l(0),_=t(()=>u[g.value]),v=l(0),y=t(()=>_.value.rooms[v.value]),x=t(()=>{let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`);t.setAttribute(`viewBox`,`0 0 ${rn} ${Q}`),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,c(`${_.value.name} museum floor plan`,`博物馆${_.value.name}平面图`));function n(n,r,i,a,o,s){let c=document.createElementNS(e,`rect`);for(let[e,t]of Object.entries({x:n,y:r,width:i,height:a,fill:o,stroke:s,"stroke-width":2,rx:3}))c.setAttribute(e,String(t));t.append(c)}n(1,1,438,238,g.value===0?`#fbf4e0`:`#e8edf9`,`#425a50`);for(let r of _.value.rooms){n(r.x,r.y,r.width,an,`#f8fcf6`,`#8b9f93`);let i=document.createElementNS(e,`text`);i.setAttribute(`x`,String(r.x+r.width/2)),i.setAttribute(`y`,String(r.y+27)),i.setAttribute(`text-anchor`,`middle`),i.setAttribute(`font-family`,`system-ui, sans-serif`),i.setAttribute(`font-size`,`14`),i.setAttribute(`fill`,`#20352e`),i.textContent=r.name,t.append(i)}return t});function S(e){return[Q-(e.y+50),e.x+e.width/2]}function C(e){g.value=e,v.value=0}let w=!1;function T(e){if(w)return;w=!0;let t=e.target,n=()=>t.fitBounds(d,{padding:[20,20],maxZoom:0,animate:!1});n(),t.on(`resize`,n),t.once(`unload`,()=>t.off(`resize`,n))}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`indoor-example`,options:p,style:{height:`350px`},role:`region`,"aria-label":c(`Indoor map of a fictional museum`,`虚构博物馆的室内地图`),onLayeradd:T},{default:M(()=>[(h(),f(n(ve),{key:g.value,svg:x.value,bounds:d},null,8,[`svg`])),(h(!0),a(r,null,b(_.value.rooms,(e,t)=>(h(),f(n(q),{key:`${g.value}-${t}`,id:`museum-room-${g.value}-${t}`,position:S(e),options:{icon:n(m),title:e.name},onClick:e=>v.value=t},{default:M(()=>[s(n(G),{options:{content:e.description}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`,`onClick`]))),128))]),_:1},8,[`aria-label`]),o(`div`,Zt,[o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":c(`Museum floors`,`博物馆楼层`)},[(h(),a(r,null,b(u,(e,t)=>o(`button`,{key:e.name,type:`button`,"aria-pressed":g.value===t,onClick:e=>C(t)},F(e.name),9,$t)),64))],8,Qt),o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":c(`Rooms on this floor`,`本层房间`)},[(h(!0),a(r,null,b(_.value.rooms,(e,t)=>(h(),a(`button`,{key:e.name,type:`button`,"aria-pressed":v.value===t,onClick:e=>v.value=t},F(e.name),9,tn))),128))],8,en),o(`p`,nn,[o(`strong`,null,F(y.value.name),1),O(` · `+F(y.value.description),1)]),o(`small`,null,F(c(`The floor plans are drawn as SVG. This demo uses local building coordinates, not map tiles.`,`楼层平面图用 SVG 绘制。本示例使用建筑本地坐标，不加载地图瓦片。`)),1)])],64))}}),sn=`<script setup lang="ts">
import {
  type LatLngBoundsExpression,
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
  DivIcon,
  SimpleCRS,
  type LeafletMap,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LMap, LMarker, LPopup, LSVGOverlay } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

type Room = {
  name: string;
  description: string;
  x: number;
  y: number;
  width: number;
};
const floors: { name: string; rooms: Room[] }[] = [
  {
    name: t('Ground floor', '一层'),
    rooms: [
      {
        name: t('Welcome desk', '服务台'),
        description: t(
          'Tickets, information and accessible entry.',
          '提供售票、咨询和无障碍入口。'
        ),
        x: 18,
        y: 22,
        width: 130,
      },
      {
        name: t('Main gallery', '主展厅'),
        description: t(
          'Start here for the museum highlights.',
          '从这里开始参观博物馆的重点展品。'
        ),
        x: 164,
        y: 22,
        width: 258,
      },
      {
        name: t('Museum shop', '博物馆商店'),
        description: t('Books, prints and gifts.', '出售书籍、版画和礼品。'),
        x: 18,
        y: 142,
        width: 168,
      },
      {
        name: t('Courtyard café', '庭院咖啡馆'),
        description: t(
          'Seating and refreshments beside the courtyard.',
          '庭院旁设有座位，提供饮品和小食。'
        ),
        x: 202,
        y: 142,
        width: 220,
      },
    ],
  },
  {
    name: t('First floor', '二层'),
    rooms: [
      {
        name: t('Design gallery', '设计展厅'),
        description: t(
          'Furniture, posters and industrial design.',
          '展出家具、海报与工业设计作品。'
        ),
        x: 18,
        y: 22,
        width: 235,
      },
      {
        name: t('Reading room', '阅览室'),
        description: t(
          'A quiet room for the museum’s reference collection.',
          '安静阅读博物馆参考资料的空间。'
        ),
        x: 269,
        y: 22,
        width: 153,
      },
      {
        name: t('Workshop', '工作坊'),
        description: t(
          'Hands-on sessions and school visits.',
          '提供动手体验和学校团体参观。'
        ),
        x: 18,
        y: 142,
        width: 210,
      },
      {
        name: t('Print archive', '版画档案室'),
        description: t(
          'Rotating selections from the print collection.',
          '定期轮换展出版画藏品。'
        ),
        x: 244,
        y: 142,
        width: 178,
      },
    ],
  },
];
const width = 440;
const height = 240;
const roomHeight = 76;
const bounds: LatLngBoundsExpression = [
  [0, 0],
  [height, width],
];
const mapOptions: MapOptions = {
  translate: props.translate,
  crs: SimpleCRS,
  center: [height / 2, width / 2],
  zoom: -1,
  minZoom: -3,
  maxZoom: 2,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  scrollWheelZoom: false,
  attributionControl: false,
};
const icon = new DivIcon({
  className: '',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8],
  html: '<span aria-hidden="true" style="display:block;width:16px;height:16px;background:#176447;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #176447"></span>',
});
const floorIndex = ref(0);
const floor = computed(() => floors[floorIndex.value]);
const roomIndex = ref(0);
const selectedRoom = computed(() => floor.value.rooms[roomIndex.value]);
const plan = computed(() => {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', \`0 0 \${width} \${height}\`);
  svg.setAttribute('role', 'img');
  svg.setAttribute(
    'aria-label',
    t(
      \`\${floor.value.name} museum floor plan\`,
      \`博物馆\${floor.value.name}平面图\`
    )
  );
  function rect(
    x: number,
    y: number,
    w: number,
    h: number,
    fill: string,
    stroke: string
  ) {
    const shape = document.createElementNS(namespace, 'rect');
    for (const [key, value] of Object.entries({
      x,
      y,
      width: w,
      height: h,
      fill,
      stroke,
      'stroke-width': 2,
      rx: 3,
    })) {
      shape.setAttribute(key, String(value));
    }
    svg.append(shape);
  }
  rect(
    1,
    1,
    width - 2,
    height - 2,
    floorIndex.value === 0 ? '#fbf4e0' : '#e8edf9',
    '#425a50'
  );
  for (const room of floor.value.rooms) {
    rect(room.x, room.y, room.width, roomHeight, '#f8fcf6', '#8b9f93');
    const text = document.createElementNS(namespace, 'text');
    text.setAttribute('x', String(room.x + room.width / 2));
    text.setAttribute('y', String(room.y + 27));
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-family', 'system-ui, sans-serif');
    text.setAttribute('font-size', '14');
    text.setAttribute('fill', '#20352e');
    text.textContent = room.name;
    svg.append(text);
  }
  return svg;
});

function roomPosition(room: Room): LatLngTuple {
  // Leaflet uses [y, x] here; the SVG's y-axis points in the opposite direction.
  return [height - (room.y + 50), room.x + room.width / 2];
}

function changeFloor(index: number) {
  floorIndex.value = index;
  roomIndex.value = 0;
}

let fitted = false;
function fitOnFirstLayer(event: LeafletEvent) {
  if (fitted) return;
  fitted = true;
  const map = event.target as LeafletMap;
  const fit = () =>
    map.fitBounds(bounds, { padding: [20, 20], maxZoom: 0, animate: false });
  fit();
  map.on('resize', fit);
  map.once('unload', () => map.off('resize', fit));
}
<\/script>

<template>
  <LMap
    id="indoor-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Indoor map of a fictional museum', '虚构博物馆的室内地图')"
    @layeradd="fitOnFirstLayer"
  >
    <LSVGOverlay :key="floorIndex" :svg="plan" :bounds="bounds" />
    <LMarker
      v-for="(room, index) in floor.rooms"
      :key="\`\${floorIndex}-\${index}\`"
      :id="\`museum-room-\${floorIndex}-\${index}\`"
      :position="roomPosition(room)"
      :options="{ icon, title: room.name }"
      @click="roomIndex = index"
    >
      <LPopup :options="{ content: room.description }" />
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Museum floors', '博物馆楼层')"
    >
      <button
        v-for="(item, index) in floors"
        :key="item.name"
        type="button"
        :aria-pressed="floorIndex === index"
        @click="changeFloor(index)"
      >
        {{ item.name }}
      </button>
    </div>
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Rooms on this floor', '本层房间')"
    >
      <button
        v-for="(room, index) in floor.rooms"
        :key="room.name"
        type="button"
        :aria-pressed="roomIndex === index"
        @click="roomIndex = index"
      >
        {{ room.name }}
      </button>
    </div>
    <p aria-live="polite">
      <strong>{{ selectedRoom.name }}</strong> · {{ selectedRoom.description }}
    </p>
    <small>{{
      t(
        'The floor plans are drawn as SVG. This demo uses local building coordinates, not map tiles.',
        '楼层平面图用 SVG 绘制。本示例使用建筑本地坐标，不加载地图瓦片。'
      )
    }}</small>
  </div>
</template>
`,cn={class:`demo-controls`},ln={class:`demo-buttons`},un={"aria-live":`polite`},dn={key:0,class:`demo-export`},fn=[`value`],pn={role:`status`},mn=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,hn=d({__name:`BoundsExport`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u={translate:i.translate,center:[51.508,-.11],zoom:13,minZoom:11,maxBounds:[[51.43,-.28],[51.62,.04]],maxBoundsViscosity:1,scrollWheelZoom:!1,doubleClickZoom:!1},d=l(),p=l(),g=l(),v=l(``),y=t(()=>{if(!d.value||!p.value)return;let[e,t]=[d.value,p.value],n=Math.min(e[0],t[0]),r=Math.max(e[0],t[0]),i=Math.min(e[1],t[1]),a=Math.max(e[1],t[1]);if(n!==r&&i!==a)return[[n,i],[r,a]]}),b=t(()=>{if(!y.value)return``;let[[e,t],[n,r]]=y.value;return JSON.stringify({type:`Feature`,properties:{},geometry:{type:`Polygon`,coordinates:[[[t,e],[r,e],[r,n],[t,n],[t,e]]]}},null,2)});_(b,()=>{v.value=``});function x(e,t){return[Number(e.toFixed(6)),Number(t.toFixed(6))]}function S(e){if(!(`latlng`in e))return;let t=x(e.latlng.lat,e.latlng.lng);!d.value||p.value?(d.value=t,p.value=void 0):p.value=t}function C(e,t){let{lat:n,lng:r}=t.target.getLatLng();(e===`first`?d:p).value=x(n,r)}function w(){d.value=p.value=void 0}function T(){d.value=[51.502,-.121],p.value=[51.514,-.099]}async function E(){let e=b.value;if(e)try{await navigator.clipboard.writeText(e),b.value===e&&(v.value=c(`GeoJSON copied.`,`GeoJSON 已复制。`))}catch{if(b.value!==e)return;g.value?.focus(),g.value?.select(),v.value=c(`Clipboard unavailable. The GeoJSON is selected for manual copying.`,`剪贴板不可用，已选中 GeoJSON 以便手动复制。`)}}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`selection-example`,options:u,style:{height:`350px`},role:`region`,"aria-label":c(`Draw a rectangle on a London map`,`在伦敦地图上绘制矩形`),onClick:S},{default:M(()=>[s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:mn}},null,8,[`options`]),y.value?(h(),f(n(Y),{key:0,"lat-lng-bounds":y.value,options:{color:`#176447`,weight:3,fillOpacity:.2,interactive:!1}},null,8,[`lat-lng-bounds`])):m(``,!0),d.value?(h(),f(n(q),{key:1,id:`selection-first`,position:d.value,options:{draggable:!0,title:c(`Drag corner A`,`拖动角点 A`)},onDragend:t[0]||=e=>C(`first`,e)},null,8,[`position`,`options`])):m(``,!0),p.value?(h(),f(n(q),{key:2,id:`selection-second`,position:p.value,options:{draggable:!0,title:c(`Drag corner B`,`拖动角点 B`)},onDragend:t[1]||=e=>C(`second`,e)},null,8,[`position`,`options`])):m(``,!0)]),_:1},8,[`aria-label`]),o(`div`,cn,[o(`div`,ln,[o(`button`,{type:`button`,onClick:T},F(c(`Use sample bounds`,`使用示例范围`)),1),d.value?(h(),a(`button`,{key:0,type:`button`,onClick:w},F(c(`Clear selection`,`清除选区`)),1)):m(``,!0),b.value?(h(),a(`button`,{key:1,type:`button`,onClick:E},F(c(`Copy GeoJSON`,`复制 GeoJSON`)),1)):m(``,!0)]),o(`p`,un,F(y.value?c(`Drag either pin to adjust the rectangle, or click the map to start over.`,`拖动任一标记调整矩形，或重新点击地图以开始新选区。`):p.value?c(`Drag a pin so the rectangle has both width and height.`,`拖动标记，使矩形同时具有宽度和高度。`):d.value?c(`Click a second corner.`,`点击第二个角点。`):c(`Click two corners on the map, or use the sample bounds.`,`在地图上选取两个角点，或使用示例范围。`)),1),b.value?(h(),a(`label`,dn,[o(`span`,null,F(c(`GeoJSON preview`,`GeoJSON 预览`)),1),o(`textarea`,{ref_key:`exportField`,ref:g,value:b.value,rows:`5`,readonly:``,spellcheck:`false`},null,8,fn)])):m(``,!0),o(`p`,pn,F(v.value),1)])],64))}}),gn=`<script setup lang="ts">
import type {
  LatLngTuple,
  LeafletPointerEvent,
  MapOptions,
  Marker,
} from 'leaflet';
import type { Feature, Polygon } from 'geojson';
import { computed, ref, watch } from 'vue';
import { LMap, LMarker, LRectangle, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.508, -0.11],
  zoom: 13,
  minZoom: 11,
  maxBounds: [
    [51.43, -0.28],
    [51.62, 0.04],
  ],
  maxBoundsViscosity: 1,
  scrollWheelZoom: false,
  doubleClickZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const first = ref<LatLngTuple>();
const second = ref<LatLngTuple>();
const exportField = ref<HTMLTextAreaElement>();
const copyStatus = ref('');

const bounds = computed<[LatLngTuple, LatLngTuple] | undefined>(() => {
  if (!first.value || !second.value) return;
  const [a, b] = [first.value, second.value];
  const south = Math.min(a[0], b[0]);
  const north = Math.max(a[0], b[0]);
  const west = Math.min(a[1], b[1]);
  const east = Math.max(a[1], b[1]);
  if (south === north || west === east) return;
  return [
    [south, west],
    [north, east],
  ];
});
const geojson = computed(() => {
  if (!bounds.value) return '';
  const [[south, west], [north, east]] = bounds.value;
  // GeoJSON uses [longitude, latitude] and the exterior ring is counter-clockwise.
  const feature: Feature<Polygon> = {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [west, south],
          [east, south],
          [east, north],
          [west, north],
          [west, south],
        ],
      ],
    },
  };
  return JSON.stringify(feature, null, 2);
});
watch(geojson, () => {
  copyStatus.value = '';
});

function point(lat: number, lng: number): LatLngTuple {
  return [Number(lat.toFixed(6)), Number(lng.toFixed(6))];
}

function chooseCorner(event: LeafletPointerEvent | MouseEvent) {
  // Ignore the native click: only Leaflet's event includes coordinates.
  if (!('latlng' in event)) return;
  const corner = point(event.latlng.lat, event.latlng.lng);
  if (!first.value || second.value) {
    first.value = corner;
    second.value = undefined;
  } else {
    second.value = corner;
  }
}

function moveCorner(which: 'first' | 'second', event: { target: Marker }) {
  const { lat, lng } = event.target.getLatLng();
  (which === 'first' ? first : second).value = point(lat, lng);
}

function clear() {
  first.value = second.value = undefined;
}

function useSample() {
  first.value = [51.502, -0.121];
  second.value = [51.514, -0.099];
}

async function copyGeoJson() {
  const snapshot = geojson.value;
  if (!snapshot) return;
  try {
    await navigator.clipboard.writeText(snapshot);
    if (geojson.value === snapshot)
      copyStatus.value = t('GeoJSON copied.', 'GeoJSON 已复制。');
  } catch {
    if (geojson.value !== snapshot) return;
    exportField.value?.focus();
    exportField.value?.select();
    copyStatus.value = t(
      'Clipboard unavailable. The GeoJSON is selected for manual copying.',
      '剪贴板不可用，已选中 GeoJSON 以便手动复制。'
    );
  }
}
<\/script>

<template>
  <LMap
    id="selection-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Draw a rectangle on a London map', '在伦敦地图上绘制矩形')"
    @click="chooseCorner"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LRectangle
      v-if="bounds"
      :lat-lng-bounds="bounds"
      :options="{
        color: '#176447',
        weight: 3,
        fillOpacity: 0.2,
        interactive: false,
      }"
    />
    <LMarker
      v-if="first"
      id="selection-first"
      :position="first"
      :options="{ draggable: true, title: t('Drag corner A', '拖动角点 A') }"
      @dragend="moveCorner('first', $event)"
    />
    <LMarker
      v-if="second"
      id="selection-second"
      :position="second"
      :options="{ draggable: true, title: t('Drag corner B', '拖动角点 B') }"
      @dragend="moveCorner('second', $event)"
    />
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons">
      <button type="button" @click="useSample">
        {{ t('Use sample bounds', '使用示例范围') }}
      </button>
      <button v-if="first" type="button" @click="clear">
        {{ t('Clear selection', '清除选区') }}
      </button>
      <button v-if="geojson" type="button" @click="copyGeoJson">
        {{ t('Copy GeoJSON', '复制 GeoJSON') }}
      </button>
    </div>
    <p aria-live="polite">
      {{
        bounds
          ? t(
              'Drag either pin to adjust the rectangle, or click the map to start over.',
              '拖动任一标记调整矩形，或重新点击地图以开始新选区。'
            )
          : second
            ? t(
                'Drag a pin so the rectangle has both width and height.',
                '拖动标记，使矩形同时具有宽度和高度。'
              )
            : first
              ? t('Click a second corner.', '点击第二个角点。')
              : t(
                  'Click two corners on the map, or use the sample bounds.',
                  '在地图上选取两个角点，或使用示例范围。'
                )
      }}
    </p>
    <label v-if="geojson" class="demo-export">
      <span>{{ t('GeoJSON preview', 'GeoJSON 预览') }}</span>
      <textarea
        ref="exportField"
        :value="geojson"
        rows="5"
        readonly
        spellcheck="false"
      />
    </label>
    <p role="status">{{ copyStatus }}</p>
  </div>
</template>
`,_n=[`aria-label`],vn=[`onClick`],yn={class:`demo-controls`},bn={class:`demo-range`},xn=11,Sn=17,Cn=d({__name:`ViewSync`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u=[{id:`park`,name:c(`Jardin du Luxembourg`,`卢森堡公园`),point:[48.8469,2.3372],walk:15,bike:6},{id:`museum`,name:c(`Musée d’Orsay`,`奥赛博物馆`),point:[48.86,2.3266],walk:22,bike:9},{id:`square`,name:c(`Place des Vosges`,`孚日广场`),point:[48.8556,2.3655],walk:28,bike:11}],d=[48.855,2.346],f=l([...d]),p=l(13),m=l(`walk`),g=t(()=>m.value===`walk`?c(`Walking`,`步行`):c(`Cycling`,`骑行`)),_={"Enter fullscreen":`Passer en plein écran`,"Exit fullscreen":`Quitter le plein écran`},v={minZoom:xn,maxZoom:Sn,scrollWheelZoom:!1,translate:e=>i.translate?.(e)??_[e]},y={autoPan:!1},x={direction:`top`,offset:[0,-10]},S={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`};function C(e=d,t=13){f.value=[...e],p.value=t}return(e,t)=>(h(),a(r,null,[o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":c(`Choose a Paris landmark`,`选择巴黎地标`)},[o(`button`,{type:`button`,onClick:t[0]||=e=>C()},F(c(`City overview`,`城市概览`)),1),(h(),a(r,null,b(u,e=>o(`button`,{key:e.id,type:`button`,onClick:t=>C(e.point,15)},F(e.name),9,vn)),64))],8,_n),s(n(K),{id:`view-sync-example`,center:f.value,"onUpdate:center":t[2]||=e=>f.value=e,zoom:p.value,"onUpdate:zoom":t[3]||=e=>p.value=e,options:v,style:{height:`350px`},role:`region`,"aria-label":c(`Interactive map of Paris landmarks`,`巴黎地标交互地图`)},{default:M(()=>[s(n($e)),s(n(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:S}),(h(),a(r,null,b(u,e=>s(n(q),{id:`view-sync-${e.id}`,key:e.id,position:e.point,options:{alt:e.name}},{default:M(()=>[s(n(Xe),{options:x},{default:M(()=>[O(F(e.name)+` · `+F(e[m.value])+` `+F(c(`min`,`分钟`)),1)]),_:2},1024),s(n(G),{options:y},{default:M(()=>[o(`strong`,null,F(e.name),1),o(`div`,null,F(g.value)+` · `+F(e[m.value])+` `+F(c(`min (simulated)`,`分钟（模拟）`)),1),o(`button`,{class:`demo-map-button`,type:`button`,onClick:t[1]||=e=>m.value=m.value===`walk`?`bike`:`walk`},F(m.value===`walk`?c(`Switch to cycling`,`切换到骑行`):c(`Switch to walking`,`切换到步行`)),1)]),_:2},1024)]),_:2},1032,[`id`,`position`,`options`])),64))]),_:1},8,[`center`,`zoom`,`aria-label`]),o(`div`,yn,[o(`label`,bn,[o(`span`,null,[O(F(c(`Zoom`,`缩放级别`))+` `,1),o(`output`,null,F(p.value),1)]),P(o(`input`,{"onUpdate:modelValue":t[4]||=e=>p.value=e,type:`range`,min:xn,max:Sn},null,512),[[N,p.value,void 0,{number:!0}]])]),o(`p`,null,F(c(`Center:`,`中心：`))+` `+F(f.value[0].toFixed(4))+`, `+F(f.value[1].toFixed(4)),1)])],64))}}),wn=`<script setup lang="ts">
import type { LatLngTuple, MapOptions, TooltipOptions } from 'leaflet';
import { computed, ref } from 'vue';
import {
  LControlFullscreen,
  LMap,
  LMarker,
  LPopup,
  LTileLayer,
  LTooltip,
} from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const stops: {
  id: string;
  name: string;
  point: LatLngTuple;
  walk: number;
  bike: number;
}[] = [
  {
    id: 'park',
    name: t('Jardin du Luxembourg', '卢森堡公园'),
    point: [48.8469, 2.3372],
    walk: 15,
    bike: 6,
  },
  {
    id: 'museum',
    name: t('Musée d’Orsay', '奥赛博物馆'),
    point: [48.86, 2.3266],
    walk: 22,
    bike: 9,
  },
  {
    id: 'square',
    name: t('Place des Vosges', '孚日广场'),
    point: [48.8556, 2.3655],
    walk: 28,
    bike: 11,
  },
];
const overview: LatLngTuple = [48.855, 2.346];
const center = ref<LatLngTuple>([...overview]);
const zoom = ref(13);
const mode = ref<'walk' | 'bike'>('walk');
const modeLabel = computed(() =>
  mode.value === 'walk' ? t('Walking', '步行') : t('Cycling', '骑行')
);
const translations: Record<string, string> = {
  'Enter fullscreen': 'Passer en plein écran',
  'Exit fullscreen': 'Quitter le plein écran',
};
const minZoom = 11;
const maxZoom = 17;
const mapOptions: MapOptions = {
  minZoom,
  maxZoom,
  scrollWheelZoom: false,
  translate: (text) => props.translate?.(text) ?? translations[text],
};
const popupOptions = { autoPan: false };
const tooltipOptions: TooltipOptions = { direction: 'top', offset: [0, -10] };
const tileOptions = {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

function focus(point: LatLngTuple = overview, level = 13) {
  center.value = [...point];
  zoom.value = level;
}
<\/script>

<template>
  <div
    class="demo-buttons"
    role="group"
    :aria-label="t('Choose a Paris landmark', '选择巴黎地标')"
  >
    <button type="button" @click="focus()">
      {{ t('City overview', '城市概览') }}
    </button>
    <button
      v-for="stop in stops"
      :key="stop.id"
      type="button"
      @click="focus(stop.point, 15)"
    >
      {{ stop.name }}
    </button>
  </div>
  <LMap
    id="view-sync-example"
    v-model:center="center"
    v-model:zoom="zoom"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Interactive map of Paris landmarks', '巴黎地标交互地图')"
  >
    <LControlFullscreen />
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="tileOptions"
    />
    <LMarker
      v-for="stop in stops"
      :id="\`view-sync-\${stop.id}\`"
      :key="stop.id"
      :position="stop.point"
      :options="{ alt: stop.name }"
    >
      <LTooltip :options="tooltipOptions">
        {{ stop.name }} · {{ stop[mode] }} {{ t('min', '分钟') }}
      </LTooltip>
      <LPopup :options="popupOptions">
        <strong>{{ stop.name }}</strong>
        <div>
          {{ modeLabel }} · {{ stop[mode] }}
          {{ t('min (simulated)', '分钟（模拟）') }}
        </div>
        <button
          class="demo-map-button"
          type="button"
          @click="mode = mode === 'walk' ? 'bike' : 'walk'"
        >
          {{
            mode === 'walk'
              ? t('Switch to cycling', '切换到骑行')
              : t('Switch to walking', '切换到步行')
          }}
        </button>
      </LPopup>
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <label class="demo-range">
      <span>{{ t('Zoom', '缩放级别') }} <output>{{ zoom }}</output></span>
      <input v-model.number="zoom" type="range" :min="minZoom" :max="maxZoom" />
    </label>
    <p>
      {{ t('Center:', '中心：') }} {{ center[0].toFixed(4) }},
      {{ center[1].toFixed(4) }}
    </p>
  </div>
</template>
`,Tn={class:`demo-controls`},En=[`aria-label`],Dn=[`onClick`],On={"aria-live":`polite`},kn=111320,An=d({__name:`ProjectedHarbor`,props:{locale:{},translate:{}},setup(e){let i=e,c=(e,t)=>i.locale===`zh-CN`?t:e,u=[50.89,-1.4],d=kn*Math.cos(u[0]*Math.PI/180);class f extends He{static code=`LOCAL:HARBOR`;static resolutions=[8,4,2,1,.5];static transformation=new ce(1,900,-1,550);static projection={bounds:new ue([-900,-550],[900,550]),project({lat:e,lng:t}){return new H((t-u[1])*d,(e-u[0])*kn)},unproject({x:e,y:t}){return new B(u[0]+t/kn,u[1]+e/d)}}}function p(e,t){let{lat:n,lng:r}=f.unproject(new H(e,t));return[n,r]}function m(e,t,n,r){return[p(e,t),p(n,r)]}let g=m(-900,-550,900,550),_=[...[-800,-600,-400,-200,0,200,400,600,800].map(e=>[p(e,-550),p(e,550)]),...[-400,-200,0,200,400].map(e=>[p(-900,e),p(900,e)])],v=[m(-570,-90,-340,400),m(-115,-310,115,400),m(340,-90,570,400)],y=[{name:c(`West pier`,`西码头`),position:p(-450,0)},{name:c(`Survey origin`,`测量原点`),position:p(0,0)},{name:c(`East pier`,`东码头`),position:p(450,0)}],x={translate:i.translate,crs:f,minZoom:1,maxZoom:4,zoomSnap:.5,zoomDelta:.5,scrollWheelZoom:!1,maxBounds:g},S=l([...u]),C=l(1),w=l([...u]),T=t(()=>f.project(new B(w.value))),E=t(()=>1/f.scale(C.value));function D(e,t=!1){w.value=e,t&&(S.value=[...e])}function ee({latlng:e}){D([e.lat,e.lng])}return(e,t)=>(h(),a(r,null,[s(n(K),{id:`projected-harbor-example`,center:S.value,"onUpdate:center":t[0]||=e=>S.value=e,zoom:C.value,"onUpdate:zoom":t[1]||=e=>C.value=e,options:x,style:{height:`350px`,background:`#dcecf2`},role:`region`,"aria-label":c(`Fictional harbor on a local coordinate grid`,`使用本地坐标网格的虚构港口`),onClick:ee},{default:M(()=>[s(n(Y),{"lat-lng-bounds":n(g),options:{color:`#245269`,weight:2,fill:!1,interactive:!1}},null,8,[`lat-lng-bounds`]),(h(),a(r,null,b(v,(e,t)=>s(n(Y),{key:t,"lat-lng-bounds":e,options:{color:`#455447`,fillColor:`#f2dfb2`,fillOpacity:.85,weight:2,interactive:!1}},null,8,[`lat-lng-bounds`])),64)),s(n(W),{latlngs:_,options:{color:`#245269`,weight:1,opacity:.45,dashArray:`4 4`,interactive:!1}}),s(n(q),{id:`harbor-survey-pin`,position:w.value,options:{title:c(`Survey point`,`测量点`),alt:c(`Survey point`,`测量点`)}},null,8,[`position`,`options`]),s(n(Qe),{options:{imperial:!1}})]),_:1},8,[`center`,`zoom`,`aria-label`]),o(`div`,Tn,[o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":c(`Choose a harbor survey point`,`选择港口测量点`)},[(h(),a(r,null,b(y,e=>o(`button`,{key:e.name,type:`button`,onClick:t=>D(e.position,!0)},F(e.name),9,Dn)),64))],8,En),o(`output`,On,F(c(`East ${Math.round(T.value.x)} m · North ${Math.round(T.value.y)} m · ${E.value.toFixed(2)} m/px`,`东向 ${Math.round(T.value.x)} 米 · 北向 ${Math.round(T.value.y)} 米 · ${E.value.toFixed(2)} 米/像素`)),1),o(`small`,null,F(c(`Click the map to measure from the survey origin, or zoom to change the resolution. Grid lines are 200 m apart; the harbor is fictional.`,`点击地图以测量相对于原点的坐标，或缩放以改变分辨率。网格线间距为 200 米；此港口为虚构。`)),1)])],64))}}),jn=`<script setup lang="ts">
import {
  Bounds,
  LatLng,
  Point,
  ProjectedCRS,
  Transformation,
  type LatLngTuple,
  type LeafletPointerEvent,
  type MapOptions,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LControlScale, LMap, LMarker, LPolyline, LRectangle } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

// A small, illustrative local projection. Use your provider's real projection
// and tile matrix definitions when working with a national grid or WMTS.
const origin: LatLngTuple = [50.89, -1.4];
const metersPerLatitude = 111_320;
const metersPerLongitude =
  metersPerLatitude * Math.cos((origin[0] * Math.PI) / 180);

class HarborCRS extends ProjectedCRS {
  static code = 'LOCAL:HARBOR';
  static resolutions = [8, 4, 2, 1, 0.5];
  static transformation = new Transformation(1, 900, -1, 550);
  static projection = {
    bounds: new Bounds([-900, -550], [900, 550]),
    project({ lat, lng }: LatLng) {
      return new Point(
        (lng - origin[1]) * metersPerLongitude,
        (lat - origin[0]) * metersPerLatitude
      );
    },
    unproject({ x, y }: Point) {
      return new LatLng(
        origin[0] + y / metersPerLatitude,
        origin[1] + x / metersPerLongitude
      );
    },
  };
}

function at(east: number, north: number): LatLngTuple {
  const { lat, lng } = HarborCRS.unproject(new Point(east, north));
  return [lat, lng];
}

function box(west: number, south: number, east: number, north: number) {
  return [at(west, south), at(east, north)];
}

const frame = box(-900, -550, 900, 550);
const grid = [
  ...[-800, -600, -400, -200, 0, 200, 400, 600, 800].map((east) => [
    at(east, -550),
    at(east, 550),
  ]),
  ...[-400, -200, 0, 200, 400].map((north) => [
    at(-900, north),
    at(900, north),
  ]),
];
const docks = [
  box(-570, -90, -340, 400),
  box(-115, -310, 115, 400),
  box(340, -90, 570, 400),
];
const points = [
  { name: t('West pier', '西码头'), position: at(-450, 0) },
  { name: t('Survey origin', '测量原点'), position: at(0, 0) },
  { name: t('East pier', '东码头'), position: at(450, 0) },
];
const mapOptions: MapOptions = {
  translate: props.translate,
  crs: HarborCRS,
  minZoom: 1,
  maxZoom: 4,
  zoomSnap: 0.5,
  zoomDelta: 0.5,
  scrollWheelZoom: false,
  maxBounds: frame,
};
const center = ref<LatLngTuple>([...origin]);
const zoom = ref(1);
const selected = ref<LatLngTuple>([...origin]);
const meters = computed(() => HarborCRS.project(new LatLng(selected.value)));
const resolution = computed(() => 1 / HarborCRS.scale(zoom.value));

function select(position: LatLngTuple, pan = false) {
  selected.value = position;
  if (pan) center.value = [...position];
}

function selectOnMap({ latlng }: LeafletPointerEvent) {
  select([latlng.lat, latlng.lng]);
}
<\/script>

<template>
  <LMap
    id="projected-harbor-example"
    v-model:center="center"
    v-model:zoom="zoom"
    :options="mapOptions"
    style="height: 350px; background: #dcecf2"
    role="region"
    :aria-label="
      t(
        'Fictional harbor on a local coordinate grid',
        '使用本地坐标网格的虚构港口'
      )
    "
    @click="selectOnMap"
  >
    <LRectangle
      :lat-lng-bounds="frame"
      :options="{
        color: '#245269',
        weight: 2,
        fill: false,
        interactive: false,
      }"
    />
    <LRectangle
      v-for="(dock, index) in docks"
      :key="index"
      :lat-lng-bounds="dock"
      :options="{
        color: '#455447',
        fillColor: '#f2dfb2',
        fillOpacity: 0.85,
        weight: 2,
        interactive: false,
      }"
    />
    <LPolyline
      :latlngs="grid"
      :options="{
        color: '#245269',
        weight: 1,
        opacity: 0.45,
        dashArray: '4 4',
        interactive: false,
      }"
    />
    <LMarker
      id="harbor-survey-pin"
      :position="selected"
      :options="{
        title: t('Survey point', '测量点'),
        alt: t('Survey point', '测量点'),
      }"
    />
    <LControlScale :options="{ imperial: false }" />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Choose a harbor survey point', '选择港口测量点')"
    >
      <button
        v-for="point in points"
        :key="point.name"
        type="button"
        @click="select(point.position, true)"
      >
        {{ point.name }}
      </button>
    </div>
    <output aria-live="polite">
      {{
        t(
          \`East \${Math.round(meters.x)} m · North \${Math.round(meters.y)} m · \${resolution.toFixed(2)} m/px\`,
          \`东向 \${Math.round(meters.x)} 米 · 北向 \${Math.round(meters.y)} 米 · \${resolution.toFixed(2)} 米/像素\`
        )
      }}
    </output>
    <small>{{
      t(
        'Click the map to measure from the survey origin, or zoom to change the resolution. Grid lines are 200 m apart; the harbor is fictional.',
        '点击地图以测量相对于原点的坐标，或缩放以改变分辨率。网格线间距为 200 米；此港口为虚构。'
      )
    }}</small>
  </div>
</template>
`,Mn={class:`demo-controls`},Nn=[`aria-label`],Pn=[`aria-pressed`,`onClick`],Fn={"aria-live":`polite`},In={class:`demo-export`},Ln=[`value`],Rn=15,zn=11,Bn=5,$=256,Vn=d({__name:`WmsRequest`,props:{locale:{},translate:{}},setup(e){let c=e,u=(e,t)=>c.locale===`zh-CN`?t:e,d=[{label:u(`Send a style`,`发送样式参数`),value:`named`,param:`contours`},{label:u(`Clear with null`,`用 null 清除`),value:`null`,param:null},{label:u(`Clear with undefined`,`用 undefined 清除`),value:`undefined`,param:void 0}],f=l(`named`),p=i(),m=Object.assign(new H(Rn,zn),{z:Bn}),g=new H(m.x*$,m.y*$),v=g.add([$,$]),y=[le.pointToLatLng(g,m.z),le.pointToLatLng(v,m.z)],x={translate:c.translate,center:le.pointToLatLng(g.add([$/2,$/2]),m.z),zoom:m.z,zoomControl:!1,scrollWheelZoom:!1,doubleClickZoom:!1,boxZoom:!1,pinchZoom:!1,dragging:!1,keyboard:!1,attributionControl:!1},S=t(()=>({layers:`demo_elevation`,styles:d.find(e=>e.value===f.value)?.param,format:`image/png`,transparent:!0,bounds:[[-70,-170],[-65,-165]],noWrap:!0})),C=l(``),w=t(()=>C.value?new URL(C.value).searchParams.get(`styles`):null);function T({target:e}){e instanceof Ae&&(p.value=e)}return _([p,f],()=>{C.value=p.value?.getTileUrl(m)??``},{flush:`post`}),(e,t)=>(h(),a(r,null,[s(n(K),{id:`wms-preview-example`,options:x,style:{height:`300px`,background:`#e7eff1`},role:`region`,"aria-label":u(`Map preview of one Web Mercator tile footprint`,`Web 墨卡托瓦片范围预览`)},{default:M(()=>[s(n(Y),{"lat-lng-bounds":y,options:{color:`#176447`,weight:2,dashArray:`6 4`,fillOpacity:.12,interactive:!1}}),s(n(Te),{"base-url":`https://example.invalid/wms`,options:S.value,onAdd:T},null,8,[`options`])]),_:1},8,[`aria-label`]),o(`div`,Mn,[o(`div`,{class:`demo-buttons`,role:`group`,"aria-label":u(`Choose the WMS styles parameter`,`选择 WMS 的 styles 参数`)},[(h(),a(r,null,b(d,e=>o(`button`,{key:e.value,type:`button`,"aria-pressed":f.value===e.value,onClick:t=>f.value=e.value},F(e.label),9,Pn)),64))],8,Nn),o(`output`,Fn,F(w.value?`styles=${w.value}`:u(`styles omitted`,`已省略 styles 参数`)),1),o(`label`,In,[O(F(u(`Generated GetMap URL`,`生成的 GetMap URL`))+` `,1),o(`textarea`,{rows:`3`,readonly:``,value:C.value,spellcheck:`false`},null,8,Ln)]),o(`small`,null,F(u(`The square marks tile ${Bn}/${Rn}/${zn}. Leaflet generates the URL and bounding box locally; no WMS server is contacted.`,`方框标记瓦片 ${Bn}/${Rn}/${zn}。Leaflet 在本地生成 URL 和边界框，不会访问 WMS 服务器。`)),1)])],64))}}),Hn=`<script setup lang="ts">
import {
  EPSG3857,
  Point,
  WMSTileLayer,
  type LeafletEvent,
  type MapOptions,
} from 'leaflet';
import { computed, ref, shallowRef, watch } from 'vue';
import { LMap, LRectangle, LTileLayerWMS } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const modes = [
  {
    label: t('Send a style', '发送样式参数'),
    value: 'named',
    param: 'contours',
  },
  { label: t('Clear with null', '用 null 清除'), value: 'null', param: null },
  {
    label: t('Clear with undefined', '用 undefined 清除'),
    value: 'undefined',
    param: undefined,
  },
] as const;
const mode = ref<(typeof modes)[number]['value']>('named');
const layer = shallowRef<WMSTileLayer>();
const tileX = 15;
const tileY = 11;
const tileZoom = 5;
const tile = Object.assign(new Point(tileX, tileY), { z: tileZoom });
const size = 256;
const northwest = new Point(tile.x * size, tile.y * size);
const southeast = northwest.add([size, size]);
const footprint = [
  EPSG3857.pointToLatLng(northwest, tile.z),
  EPSG3857.pointToLatLng(southeast, tile.z),
];
const mapOptions: MapOptions = {
  translate: props.translate,
  center: EPSG3857.pointToLatLng(northwest.add([size / 2, size / 2]), tile.z),
  zoom: tile.z,
  zoomControl: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  pinchZoom: false,
  dragging: false,
  keyboard: false,
  attributionControl: false,
};
const options = computed(() => ({
  layers: 'demo_elevation',
  styles: modes.find((item) => item.value === mode.value)?.param,
  format: 'image/png',
  transparent: true,
  // Exclude the visible area so that Leaflet never sends imagery requests.
  bounds: [
    [-70, -170],
    [-65, -165],
  ] as [number, number][],
  noWrap: true,
}));
const url = ref('');
const stylesSent = computed(() =>
  url.value ? new URL(url.value).searchParams.get('styles') : null
);

function captureLayer({ target }: LeafletEvent) {
  if (target instanceof WMSTileLayer) layer.value = target;
}

// The Vue wrapper updates setParams before this post-render URL read.
watch(
  [layer, mode],
  () => {
    url.value = layer.value?.getTileUrl(tile) ?? '';
  },
  { flush: 'post' }
);
<\/script>

<template>
  <LMap
    id="wms-preview-example"
    :options="mapOptions"
    style="height: 300px; background: #e7eff1"
    role="region"
    :aria-label="
      t(
        'Map preview of one Web Mercator tile footprint',
        'Web 墨卡托瓦片范围预览'
      )
    "
  >
    <LRectangle
      :lat-lng-bounds="footprint"
      :options="{
        color: '#176447',
        weight: 2,
        dashArray: '6 4',
        fillOpacity: 0.12,
        interactive: false,
      }"
    />
    <LTileLayerWMS
      base-url="https://example.invalid/wms"
      :options="options"
      @add="captureLayer"
    />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="
        t('Choose the WMS styles parameter', '选择 WMS 的 styles 参数')
      "
    >
      <button
        v-for="item in modes"
        :key="item.value"
        type="button"
        :aria-pressed="mode === item.value"
        @click="mode = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <output aria-live="polite">{{
      stylesSent
        ? \`styles=\${stylesSent}\`
        : t('styles omitted', '已省略 styles 参数')
    }}</output>
    <label class="demo-export">
      {{ t('Generated GetMap URL', '生成的 GetMap URL') }}
      <textarea rows="3" readonly :value="url" spellcheck="false"></textarea>
    </label>
    <small>{{
      t(
        \`The square marks tile \${tileZoom}/\${tileX}/\${tileY}. Leaflet generates the URL and bounding box locally; no WMS server is contacted.\`,
        \`方框标记瓦片 \${tileZoom}/\${tileX}/\${tileY}。Leaflet 在本地生成 URL 和边界框，不会访问 WMS 服务器。\`
      )
    }}</small>
  </div>
</template>
`,Un=`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><circle cx="14" cy="14" r="12" fill="#047857" stroke="white" stroke-width="3"/></svg>`,Wn=((e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n})(d({__name:`CustomTiles`,props:{locale:{},translate:{}},setup(e){let t=e,i=(e,n)=>t.locale===`zh-CN`?n:e,c=[51.508,-.11],u=[51.508,-.134],d=[51.508,-.086],f=l(!0),p=new ge(c,{radius:620,color:`#0f766e`,fillOpacity:.13}),m=`data:image/svg+xml,${encodeURIComponent(Un)}`,g=({tile:e,coords:{x:t,y:n,z:r},size:i})=>{let a=document.createElement(`canvas`);a.width=i.x,a.height=i.y,e.append(a);let o=a.getContext(`2d`);o.fillStyle=(t+n)%2?`#e0f2fe`:`#eff6ff`,o.fillRect(0,0,i.x,i.y),o.strokeStyle=`#91b3cf`,o.strokeRect(.5,.5,i.x-1,i.y-1),o.fillStyle=`#25446b`,o.font=`13px monospace`,o.fillText(`z${r} / ${t} / ${n}`,10,22)};return(e,l)=>(h(),a(r,null,[s(n(rt),null,{default:M(({renderer:e})=>[s(n(K),{id:`custom-tiles-example`,center:c,zoom:13,options:{renderer:e,minZoom:11,maxZoom:16,scrollWheelZoom:!1,attributionControl:!1,translate:t.translate},style:{height:`350px`,background:`#e0f2fe`},role:`region`,"aria-label":i(`Custom tile map`,`自定义瓦片地图`)},{default:M(()=>[s(n(Ce),{"render-tile":g,options:{noWrap:!0}}),s(n(Ye),null,{default:M(()=>[s(n(Ee),{layer:f.value?n(p):null},null,8,[`layer`])]),_:1}),s(n(De),{latlng:c,options:{radius:5,color:`#164e63`}}),s(n(it),null,{default:M(({renderer:e})=>[s(n(W),{latlngs:[u,d],options:{renderer:e,color:`#7c3aed`,dashArray:`4 8`}},null,8,[`latlngs`,`options`])]),_:1}),s(n(tt),{options:{iconUrl:m,iconSize:[28,28]}},{default:M(({icon:e})=>[s(n(q),{id:`custom-image-pin`,latlng:u,options:{icon:e,title:i(`Image icon`,`图片图标`)}},null,8,[`options`])]),_:1},8,[`options`]),s(n(nt),{options:{html:`★`,className:`custom-tile-star`,iconSize:[28,28]}},{default:M(({icon:e})=>[s(n(q),{id:`custom-html-pin`,latlng:d,options:{icon:e,title:i(`HTML icon`,`HTML 图标`)}},null,8,[`options`])]),_:1})]),_:1},8,[`options`,`aria-label`])]),_:1}),o(`p`,null,[o(`label`,null,[P(o(`input`,{"onUpdate:modelValue":l[0]||=e=>f.value=e,type:`checkbox`},null,512),[[y,f.value]]),O(` `+F(i(`Show the native Leaflet circle`,`显示 Leaflet 原生圆形`)),1)])])],64))}}),[[`__scopeId`,`data-v-e9b803e9`]]),Gn=`<script setup lang="ts">
import { Circle, type LatLngTuple, type MapOptions } from 'leaflet';
import { ref } from 'vue';
import {
  LCanvas,
  LCircleMarker,
  LDivIcon,
  LGridLayer,
  LIcon,
  LLayerGroup,
  LMap,
  LMarker,
  LNativeLayer,
  LPolyline,
  LSVG,
  type GridTileRenderer,
} from 'vueleaflet';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;
const center: LatLngTuple = [51.508, -0.11];
const west: LatLngTuple = [51.508, -0.134];
const east: LatLngTuple = [51.508, -0.086];
const showCircle = ref(true);
const circle = new Circle(center, {
  radius: 620,
  color: '#0f766e',
  fillOpacity: 0.13,
});
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><circle cx="14" cy="14" r="12" fill="#047857" stroke="white" stroke-width="3"/></svg>';
const iconUrl = \`data:image/svg+xml,\${encodeURIComponent(svg)}\`;

const renderTile: GridTileRenderer = ({ tile, coords: { x, y, z }, size }) => {
  const canvas = document.createElement('canvas');
  canvas.width = size.x;
  canvas.height = size.y;
  tile.append(canvas);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = (x + y) % 2 ? '#e0f2fe' : '#eff6ff';
  ctx.fillRect(0, 0, size.x, size.y);
  ctx.strokeStyle = '#91b3cf';
  ctx.strokeRect(0.5, 0.5, size.x - 1, size.y - 1);
  ctx.fillStyle = '#25446b';
  ctx.font = '13px monospace';
  ctx.fillText(\`z\${z} / \${x} / \${y}\`, 10, 22);
};
<\/script>

<template>
  <LCanvas v-slot="{ renderer }">
    <LMap
      id="custom-tiles-example"
      :center="center"
      :zoom="13"
      :options="{
        renderer,
        minZoom: 11,
        maxZoom: 16,
        scrollWheelZoom: false,
        attributionControl: false,
        translate: props.translate,
      }"
      style="height: 350px; background: #e0f2fe"
      role="region"
      :aria-label="t('Custom tile map', '自定义瓦片地图')"
    >
      <LGridLayer :render-tile="renderTile" :options="{ noWrap: true }" />
      <LLayerGroup>
        <LNativeLayer :layer="showCircle ? circle : null" />
      </LLayerGroup>
      <LCircleMarker
        :latlng="center"
        :options="{ radius: 5, color: '#164e63' }"
      />
      <LSVG v-slot="{ renderer: svgRenderer }">
        <LPolyline
          :latlngs="[west, east]"
          :options="{
            renderer: svgRenderer,
            color: '#7c3aed',
            dashArray: '4 8',
          }"
        />
      </LSVG>
      <LIcon v-slot="{ icon }" :options="{ iconUrl, iconSize: [28, 28] }">
        <LMarker
          id="custom-image-pin"
          :latlng="west"
          :options="{ icon, title: t('Image icon', '图片图标') }"
        />
      </LIcon>
      <LDivIcon
        v-slot="{ icon }"
        :options="{
          html: '★',
          className: 'custom-tile-star',
          iconSize: [28, 28],
        }"
      >
        <LMarker
          id="custom-html-pin"
          :latlng="east"
          :options="{ icon, title: t('HTML icon', 'HTML 图标') }"
        />
      </LDivIcon>
    </LMap>
  </LCanvas>
  <p>
    <label>
      <input v-model="showCircle" type="checkbox" />
      {{ t('Show the native Leaflet circle', '显示 Leaflet 原生圆形') }}
    </label>
  </p>
</template>

<style scoped>
:deep(.custom-tile-star) {
  display: grid;
  place-items: center;
  border: 2px solid white;
  border-radius: 50%;
  background: #7c3aed;
  color: white;
  font-size: 16px;
}
</style>
`,Kn={id:`examples`,class:`examples-section shell`,"aria-labelledby":`examples-title`},qn={class:`eyebrow section-index`},Jn={class:`section-heading`},Yn={id:`examples-title`},Xn=[`aria-label`],Zn=[`aria-pressed`,`onClick`],Qn={"aria-hidden":`true`},$n={id:`example-preview`,class:`example-preview`,"aria-labelledby":`example-name`},er={class:`example-intro`},tr={id:`example-name`},nr=[`aria-label`],rr={class:`example-live`},ir={class:`code-card`},ar={class:`code-header`},or={key:0,class:`copy-error`},sr={key:0,class:`example-asset`},cr={key:1,class:`example-asset`},lr={class:`sr-only`,role:`status`},ur={class:`vapor-callout`,"aria-labelledby":`vapor-callout-title`},dr={class:`eyebrow`},fr={id:`vapor-callout-title`},pr=[`href`],mr=d({__name:`ExampleGallery`,setup(e){let i=t(()=>[{id:`view-sync`,label:v(`Map view sync`,`地图视图同步`),title:v(`Explore Paris landmarks`,`探索巴黎地标`),description:v(`Jump to a landmark, sync the map view with Vue state, or try the new fullscreen control with a localized label. Switch travel modes in an open popup.`,`跳转到地标，将地图视图与 Vue 状态同步，或试用带本地化标签的全屏控件。在打开的弹窗里也能切换出行方式。`),components:[`LMap`,`LControlFullscreen`,`LPopup`,`LTooltip`],view:Cn,source:wn,file:`ViewSync.vue`},{id:`projected-harbor`,label:v(`Projected harbor`,`港口坐标网格`),title:v(`Survey a harbor on a meter grid`,`在米制坐标网格上测量港口`),description:v(`Pick a pier or click anywhere on the grid to read its local coordinates. Zoom to see how ProjectedCRS changes the resolution in meters per pixel.`,`选择码头或点击网格上的任意位置，读取本地坐标。缩放地图，查看 ProjectedCRS 如何改变每像素对应的米数。`),components:[`ProjectedCRS`,`LMap`,`LControlScale`],view:An,source:jn,file:`ProjectedHarbor.vue`},{id:`wms-request`,label:v(`WMS request`,`WMS 请求预览`),title:v(`See which parameters a WMS server would receive`,`查看 WMS 服务器会收到哪些参数`),description:v(`Toggle the styles parameter and inspect the GetMap URL generated by Leaflet. Clearing the value with null or undefined removes it from the URL.`,`切换 styles 参数并查看 Leaflet 生成的 GetMap URL。将值设为 null 或 undefined，即可从 URL 中移除该参数。`),components:[`LTileLayerWMS`,`LRectangle`],view:Vn,source:Hn,file:`WmsRequest.vue`},{id:`custom-tiles`,label:v(`Custom tiles and layers`,`自定义瓦片与图层`),title:v(`Draw a map without a tile server`,`不依赖瓦片服务器绘制地图`),description:v(`Pan or zoom to draw new tiles. Toggle a native Leaflet circle and compare image and HTML icons, a Canvas point, and an SVG line.`,`平移或缩放地图来绘制新瓦片。切换 Leaflet 原生圆形，查看图片和 HTML 图标、Canvas 圆点和 SVG 线条。`),components:[`LGridLayer`,`LNativeLayer`,`LIcon`,`LDivIcon`,`LCanvas`,`LSVG`],view:Wn,source:Gn,file:`CustomTiles.vue`},{id:`zones`,label:v(`GeoJSON zones`,`GeoJSON 区域`),title:v(`Explore three London zones`,`探索伦敦的三个示例区域`),description:v(`Hover or select a zone to see feature styles, tooltips, and sample data from a GeoJSON collection.`,`悬停或选择一个区域，查看 GeoJSON 要素的样式、提示框和示例数据。`),components:[`LGeojson`,`LTileLayer`],view:ut,source:dt,file:`GeoJsonZones.vue`},{id:`delivery`,label:v(`Delivery radius`,`配送半径`),title:v(`Draw a shop’s delivery radius`,`绘制店铺的配送范围`),description:v(`Move a shop pin and adjust the radius to see a circle react to Vue state.`,`移动店铺标记并调整配送半径，观察圆形图层如何随 Vue 状态更新。`),components:[`LMarker`,`LCircle`],view:gt,source:_t,file:`DeliveryRadius.vue`},{id:`history`,label:v(`Historical overlay`,`历史地图叠加`),title:v(`Compare two views of London`,`比较伦敦的两种地图视图`),description:v(`Blend a historical-style illustration with today’s basemap, or hide the overlay using a custom Leaflet control.`,`将仿历史插图叠加在现代底图上，也可以通过自定义 Leaflet 控件隐藏叠加层。`),components:[`LImageOverlay`,`LControl`],view:xt,source:St,file:`HistoricalOverlay.vue`},{id:`coffee`,label:v(`Coffee map`,`咖啡馆地图`),title:v(`Find a café with the right amenities`,`按所需设施筛选咖啡馆`),description:v(`Filter a group of Seattle café pins by Wi-Fi and outdoor seating, then open a pin to see its amenities.`,`按无线网络和户外座位筛选西雅图咖啡馆，再打开标记查看设施详情。`),components:[`LLayerGroup`,`LMarker`,`LPopup`],view:kt,source:At,file:`CoffeeMap.vue`},{id:`campus`,label:v(`Campus guide`,`校园导览`),title:v(`Explore a campus one layer at a time`,`按图层探索校园`),description:v(`Switch teaching, dining, and parking on independently with Leaflet’s layer control.`,`使用 Leaflet 图层控件分别显示或隐藏教学区、餐饮区和停车区。`),components:[`LControlLayers`,`LPolygon`],view:Pt,source:Ft,file:`CampusGuide.vue`},{id:`trails`,label:v(`Trail comparison`,`步道对比`),title:v(`Compare a lakeside walk and a longer trail`,`对比湖畔散步路线和较长步道`),description:v(`Switch routes to compare their distances and explore labeled stops along each line.`,`切换路线以比较距离，并查看沿线带有标签的地点。`),components:[`LPolyline`,`LTooltip`,`LControlScale`],view:Vt,source:Ht,file:`TrailComparison.vue`},{id:`bus`,label:v(`Bus playback`,`公交回放`),title:v(`Follow two buses along Market Street`,`跟踪市场街上的两辆公交车`),description:v(`Play or scrub the simulated timeline. Colored markers rotate along the route, and an open popup updates as the next stop changes.`,`播放或拖动模拟时间轴。彩色标记会随路线改变朝向，打开的弹窗也会更新下一站。`),components:[`LMarker`,`LPolyline`,`LPopup`],view:Yt,source:Xt,file:`BusPlayback.vue`},{id:`indoor`,label:v(`Indoor guide`,`室内导览`),title:v(`Navigate a museum without map tiles`,`不用地图瓦片也能浏览博物馆`),description:v(`Switch floors and select a room on an SVG plan using the building’s own coordinate system.`,`切换楼层，在使用建筑本地坐标的 SVG 平面图上选择房间。`),components:[`LSVGOverlay`,`LMarker`,`SimpleCRS`],view:on,source:sn,file:`IndoorGuide.vue`},{id:`bounds`,label:v(`Bounds export`,`范围导出`),title:v(`Draw a rectangle and export GeoJSON`,`绘制矩形并导出 GeoJSON`),description:v(`Choose two corners, adjust them with draggable pins, and copy the resulting polygon.`,`选取两个角点并拖动标记进行调整，然后复制生成的多边形。`),components:[`LRectangle`,`LMarker`],view:hn,source:gn,file:`BoundsExport.vue`}]),c=new URLSearchParams(location.search).get(`demo`),u=l(Math.max(0,i.value.findIndex(({id:e})=>e===c))),d=t(()=>i.value[u.value]),p=t(()=>d.value.source.replace(`'../../src'`,`'vueleaflet'`)),g=l(`idle`),_=t(()=>g.value===`copied`?v(`Vue source copied.`,`Vue 源码已复制。`):g.value===`failed`?v(`Clipboard unavailable. Select the source below to copy it manually.`,`剪贴板不可用，请选中下方源码后手动复制。`):``);function y(e){e!==u.value&&(u.value=e,g.value=`idle`)}async function x(){let e=d.value.id;try{if(await navigator.clipboard.writeText(p.value),d.value.id!==e)return;g.value=`copied`}catch{if(d.value.id!==e)return;g.value=`failed`}}return(e,t)=>(h(),a(`section`,Kn,[o(`p`,qn,`02 / `+F(n(v)(`EXAMPLES`,`示例`)),1),o(`div`,Jn,[o(`h2`,Yn,F(n(v)(`Try it on the map.`,`动手试试地图`)),1),o(`p`,null,F(n(v)(`${i.value.length} interactive maps with copyable Vue source, built with Leaflet 2 beta.`,`体验 ${i.value.length} 个基于 Leaflet 2 beta 的交互地图，每个示例都提供可复制的 Vue 源码。`)),1)]),o(`div`,{class:`example-picker`,role:`group`,"aria-label":n(v)(`Choose a map example`,`选择地图示例`)},[(h(!0),a(r,null,b(i.value,(e,t)=>(h(),a(`button`,{key:e.id,type:`button`,"aria-pressed":u.value===t,"aria-controls":`example-preview`,onClick:e=>y(t)},[o(`span`,Qn,F(String(t+1).padStart(2,`0`)),1),O(` `+F(e.label),1)],8,Zn))),128))],8,Xn),o(`div`,$n,[o(`div`,er,[o(`div`,null,[o(`h3`,tr,F(d.value.title),1),o(`p`,null,F(d.value.description),1)]),o(`ul`,{class:`component-tags`,"aria-label":n(v)(`Example components`,`示例使用的组件`)},[(h(!0),a(r,null,b(d.value.components,e=>(h(),a(`li`,{key:e},F(e),1))),128))],8,nr)]),o(`div`,rr,[(h(),f(D(d.value.view),{key:`${d.value.id}-${n(k)}`,locale:n(k),translate:n(k)===`zh-CN`?n(ee):void 0},null,8,[`locale`,`translate`]))]),(h(),a(`details`,{key:d.value.id,class:`example-source`},[o(`summary`,null,[O(F(n(v)(`View Vue source`,`查看 Vue 源码`))+` `,1),o(`span`,null,F(d.value.file),1)]),o(`div`,ir,[o(`div`,ar,[o(`span`,null,F(d.value.file),1),o(`button`,{type:`button`,onClick:x},F(g.value===`copied`?n(v)(`Copied!`,`已复制`):n(v)(`Copy code`,`复制代码`)),1)]),s(Pe,{source:p.value,language:`vue`,label:n(v)(`${d.value.file} source code`,`${d.value.file} 源码`)},null,8,[`source`,`label`]),g.value===`failed`?(h(),a(`p`,or,F(_.value),1)):m(``,!0)]),d.value.id===`history`&&n(k)===`en`?(h(),a(`p`,sr,[...t[0]||=[O(` Also save `,-1),o(`a`,{href:`/london-sketch.svg`,download:``},`london-sketch.svg`,-1),O(` in your app’s `,-1),o(`code`,null,`public/`,-1),O(` directory. `,-1)]])):d.value.id===`history`?(h(),a(`p`,cr,[...t[1]||=[O(` 请将 `,-1),o(`a`,{href:`/london-sketch.svg`,download:``},`london-sketch.svg`,-1),O(` 保存到应用的 `,-1),o(`code`,null,`public/`,-1),O(` 目录。 `,-1)]])):m(``,!0)])),o(`p`,lr,F(_.value),1)]),o(`aside`,ur,[o(`div`,null,[o(`p`,dr,F(n(v)(`EXPERIMENTAL / VUE 3.6 RC`,`实验性功能 / VUE 3.6 RC`)),1),o(`h3`,fr,F(n(v)(`Vue Vapor compatibility`,`Vue Vapor 兼容性`)),1),o(`p`,null,F(n(v)(`Try regular vueleaflet components inside a Vapor app.`,`在 Vapor 应用中体验常规 vueleaflet 组件。`)),1)]),o(`a`,{class:`button secondary`,href:n(C)(`/vapor/`)},[O(F(n(v)(`Open Vapor demo`,`打开 Vapor 示例`))+` `,1),t[2]||=o(`span`,{"aria-hidden":`true`},`→`,-1)],8,pr)])]))}}),hr={class:`skip-link`,href:`#main`},gr={class:`site-header`},_r={class:`shell header-inner`},vr=[`aria-label`],yr={href:`#components`},br={href:`#examples`},xr={href:`#quickstart`},Sr=[`href`],Cr={class:`header-actions`},wr={id:`main`},Tr={id:`top`,class:`hero shell`,"aria-labelledby":`hero-title`},Er={class:`hero-copy`},Dr={class:`eyebrow`},Or={key:0,id:`hero-title`},kr={key:1,id:`hero-title`},Ar={class:`hero-description`},jr={class:`actions`},Mr={class:`button primary`,href:`#quickstart`},Nr=[`href`],Pr={class:`install-line`},Fr={key:2,class:`copy-error`},Ir={class:`sr-only`,role:`status`},Lr={class:`map-card`,"aria-labelledby":`demo-caption`},Rr={id:`demo-caption`,class:`map-header`},zr={class:`map-viewport`},Br={key:0,class:`tile-note`},Vr={class:`map-toolbar`},Hr=[`aria-pressed`],Ur={class:`map-coordinates`},Wr={id:`components`,class:`components-section`,"aria-labelledby":`components-title`},Gr={class:`shell`},Kr={class:`eyebrow section-index`},qr={class:`section-heading`},Jr={id:`components-title`},Yr=[`href`],Xr={class:`feature-grid`},Zr={class:`feature-top`},Qr={viewBox:`0 0 24 24`,width:`24`,height:`24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},$r={key:0,d:`m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5`},ei={key:1,d:`M7 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 0h9a3 3 0 1 1 0 6H8a3 3 0 0 0 0 6h9m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z`},ti={key:2,d:`M4 7h5m4 0h7M4 12h10m4 0h2M4 17h2m4 0h10M9 5v4m5 1v4m-8 1v4`},ni=[`aria-label`],ri={id:`quickstart`,class:`quickstart shell`,"aria-labelledby":`quickstart-title`},ii={class:`eyebrow section-index`},ai={key:0,id:`quickstart-title`},oi={key:1,id:`quickstart-title`},si={key:2,class:`steps`},ci={key:3,class:`steps`},li=[`href`],ui={class:`code-card`},di={class:`code-header`},fi={key:0,class:`copy-error`},pi={class:`site-footer`},mi={class:`shell footer-inner`},hi=[`aria-label`],gi=[`href`],_i=`https://github.com/brandonxiang/vueleaflet`,vi=`london-demo`,yi=13,bi=`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,xi=d({__name:`Layout`,setup(e){let i=[51.508,-.111],c=l([...i]),u=l(yi),d={scrollWheelZoom:!1,translate:ee},p={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,maxZoom:19},g=[[51.5007,-.1246],[51.5011,-.1225],[51.502,-.1196],[51.5052,-.1166],[51.5073,-.1109],[51.508,-.1094],[51.5076,-.1055],[51.5083,-.1018],[51.5092,-.0986],[51.5109,-.0985],[51.5138,-.0984]],_=t(()=>[{id:`westminster`,name:v(`Westminster`,`威斯敏斯特`),point:g[0]},{id:`st-pauls`,name:v(`St Paul’s Cathedral`,`圣保罗大教堂`),point:g[g.length-1]}]),y=new Ge({className:`demo-pin`,iconSize:[20,20],iconAnchor:[10,10],popupAnchor:[0,-10]}),x=l(!0),S=l(!1),w=t(()=>{let[e,t]=c.value,n=e<0?v(`S`,`南纬`):v(`N`,`北纬`),r=t<0?v(`W`,`西经`):v(`E`,`东经`);return`${Math.abs(e).toFixed(3)}° ${n} / ${Math.abs(t).toFixed(3)}° ${r}`});function T(e){e.target.once(`tileerror`,()=>{S.value=!0})}function E(){c.value=[...i],u.value=yi}let D=t(()=>[{number:`01`,icon:`layers`,title:v(`Compose in Vue`,`用 Vue 组合地图`),description:v(`Nest tile layers, markers, and popups like any other Vue components. Pass options through props and listen to Leaflet events in your template.`,`像使用其他 Vue 组件一样嵌套瓦片图层、标记和弹窗。通过 props 传入配置，并在模板中监听 Leaflet 事件。`),components:[`LMap`,`LTileLayer`,`LMarker`]},{number:`02`,icon:`route`,title:v(`Draw on the map`,`在地图上绘制`),description:v(`Plot routes, draw boundaries, or render GeoJSON. Group related layers and update them as your application state changes.`,`绘制路线和边界，或渲染 GeoJSON。将相关图层分组，并随应用状态更新。`),components:[`LPolyline`,`LPolygon`,`LGeojson`]},{number:`03`,icon:`controls`,title:v(`Add your own controls`,`添加自定义控件`),description:v(`Add a scale or layer switcher, or put your own Vue content inside a Leaflet control using a slot.`,`添加比例尺或图层切换器，也可通过插槽把 Vue 内容放进 Leaflet 控件。`),components:[`LControl`,`LControlScale`,`LControlLayers`]}]),A=l(``),j=l(``),N=t(()=>A.value===`example`?v(`Copied!`,`已复制`):v(`Copy code`,`复制代码`)),P=t(()=>j.value?v(`Clipboard unavailable. Select the text to copy it manually.`,`剪贴板不可用，请选中文字后手动复制。`):A.value===`example`?v(`Example code copied.`,`示例代码已复制。`):A.value===`install`?v(`Install command copied.`,`安装命令已复制。`):``);async function I(e,t){j.value=``;try{await navigator.clipboard.writeText(e),A.value=t}catch{A.value=``,j.value=t}}return(e,t)=>(h(),a(r,null,[o(`a`,hr,F(n(v)(`Skip to content`,`跳到主要内容`)),1),o(`header`,gr,[o(`div`,_r,[t[7]||=o(`a`,{class:`wordmark`,href:`#top`},[o(`img`,{src:`/mark.svg`,alt:``,width:`32`,height:`32`}),O(`vueleaflet`),o(`span`,null,`.`)],-1),o(`nav`,{"aria-label":n(v)(`Main navigation`,`主导航`)},[o(`a`,yr,F(n(v)(`Components`,`组件`)),1),o(`a`,br,F(n(v)(`Examples`,`示例`)),1),o(`a`,xr,F(n(v)(`Quick start`,`快速开始`)),1),o(`a`,{href:n(C)(`/docs/`)},F(n(v)(`Docs`,`文档`)),9,Sr),o(`a`,{class:`github-nav-link`,href:_i},[...t[5]||=[O(`GitHub `,-1),o(`span`,{"aria-hidden":`true`},`↗`,-1)]])],8,vr),o(`div`,Cr,[s(te),o(`a`,{class:`github-link header-github`,href:_i},[...t[6]||=[O(`GitHub `,-1),o(`span`,{"aria-hidden":`true`},`↗`,-1)]])])])]),o(`main`,wr,[o(`section`,Tr,[o(`div`,Er,[o(`p`,Dr,[t[8]||=o(`span`,{class:`status-dot`},null,-1),O(` `+F(n(v)(`VUE 3 COMPONENTS FOR LEAFLET`,`面向 Leaflet 的 Vue 3 组件`)),1)]),n(k)===`en`?(h(),a(`h1`,Or,[...t[9]||=[O(` Build maps`,-1),o(`br`,null,null,-1),O(`the `,-1),o(`em`,null,`Vue`,-1),O(` way. `,-1)]])):(h(),a(`h1`,kr,[...t[10]||=[O(`用 `,-1),o(`em`,null,`Vue`,-1),o(`br`,null,null,-1),O(`构建地图。`,-1)]])),o(`p`,Ar,F(n(v)(`Make interactive maps with Vue components. Compose layers, markers, and controls in your template, with Leaflet doing the work underneath.`,`用 Vue 组件构建交互式地图。在模板中组合图层、标记和控件，底层地图交互由 Leaflet 处理。`)),1),o(`div`,jr,[o(`a`,Mr,[O(F(n(v)(`Get started`,`开始使用`))+` `,1),t[11]||=o(`span`,{"aria-hidden":`true`},`↘`,-1)]),o(`a`,{class:`button secondary`,href:n(C)(`/docs/#api`)},[O(F(n(v)(`Component docs`,`组件文档`))+` `,1),t[12]||=o(`span`,{"aria-hidden":`true`},`↗`,-1)],8,Nr)]),o(`div`,Pr,[t[13]||=o(`span`,{"aria-hidden":`true`},`$`,-1),o(`code`,null,F(n(Ne)),1),o(`button`,{type:`button`,onClick:t[0]||=e=>I(n(`npm install vueleaflet@3.0.3 vue@3 leaflet@1`),`install`)},F(A.value===`install`?n(v)(`Copied!`,`已复制`):n(v)(`Copy`,`复制`)),1)]),j.value===`install`?(h(),a(`p`,Fr,F(P.value),1)):m(``,!0),o(`p`,Ir,F(P.value),1)]),o(`figure`,Lr,[o(`figcaption`,Rr,[o(`span`,null,[t[14]||=o(`span`,{class:`status-dot`},null,-1),O(` `+F(n(v)(`LIVE DEMO`,`在线演示`)),1)]),o(`span`,null,F(n(v)(`LONDON, UK`,`英国伦敦`)),1)]),o(`div`,zr,[(h(),f(n(K),{id:vi,key:n(k),center:c.value,"onUpdate:center":t[1]||=e=>c.value=e,zoom:u.value,"onUpdate:zoom":t[2]||=e=>u.value=e,options:d,class:`live-map`,role:`region`,"aria-label":n(v)(`Interactive London map`,`伦敦交互式地图`)},{default:M(()=>[s(n(J),{"url-template":bi,options:p,onAdd:T}),x.value?(h(),f(n(W),{key:0,latlngs:g,options:{color:`#176447`,weight:5,dashArray:`8 9`}})):m(``,!0),(h(!0),a(r,null,b(_.value,e=>(h(),f(n(q),{id:e.id,key:e.id,position:e.point,options:{icon:n(y),title:e.name}},{default:M(()=>[s(n(G),{options:{content:e.name}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1},8,[`center`,`zoom`,`aria-label`])),S.value?(h(),a(`p`,Br,F(n(v)(`Some map tiles are unavailable. The route and markers still work.`,`部分地图瓦片不可用，路线和标记仍可使用。`)),1)):m(``,!0)]),o(`div`,Vr,[o(`button`,{type:`button`,class:`route-toggle`,"aria-pressed":x.value,onClick:t[3]||=e=>x.value=!x.value},[t[15]||=o(`span`,{"aria-hidden":`true`},null,-1),O(` `+F(n(v)(`Walking route`,`步行路线`)),1)],8,Hr),o(`button`,{type:`button`,class:`reset-map`,onClick:E},[O(F(n(v)(`Reset view`,`重置视图`))+` `,1),t[16]||=o(`span`,{"aria-hidden":`true`},`↺`,-1)])]),o(`p`,Ur,[t[17]||=o(`span`,{"aria-hidden":`true`},`⌖`,-1),O(` `+F(w.value),1)])])]),o(`section`,Wr,[o(`div`,Gr,[o(`p`,Kr,`01 / `+F(n(v)(`COMPONENTS`,`组件`)),1),o(`div`,qr,[o(`h2`,Jr,F(n(v)(`The pieces of your map.`,`组成地图的组件`)),1),o(`a`,{class:`text-link`,href:n(C)(`/docs/#api`)},[O(F(n(v)(`Full component reference`,`完整组件参考`))+` `,1),t[18]||=o(`span`,{"aria-hidden":`true`},`↗`,-1)],8,Yr)]),o(`div`,Xr,[(h(!0),a(r,null,b(D.value,e=>(h(),a(`article`,{key:e.number,class:`feature-card`},[o(`div`,Zr,[(h(),a(`svg`,Qr,[e.icon===`layers`?(h(),a(`path`,$r)):e.icon===`route`?(h(),a(`path`,ei)):(h(),a(`path`,ti))])),o(`span`,null,F(e.number),1)]),o(`h3`,null,F(e.title),1),o(`p`,null,F(e.description),1),o(`ul`,{class:`component-tags`,"aria-label":n(v)(`Example components`,`示例使用的组件`)},[(h(!0),a(r,null,b(e.components,e=>(h(),a(`li`,{key:e},F(e),1))),128))],8,ni)]))),128))])])]),s(mr),o(`section`,ri,[o(`div`,null,[o(`p`,ii,` 03 / `+F(n(v)(`QUICK START`,`快速开始`)),1),n(k)===`en`?(h(),a(`h2`,ai,[...t[19]||=[O(` Put your first`,-1),o(`br`,null,null,-1),O(`pin on the map. `,-1)]])):(h(),a(`h2`,oi,`添加第一个地图标记`)),n(k)===`en`?(h(),a(`ol`,si,[...t[20]||=[o(`li`,null,[O(` Install `),o(`code`,null,`vueleaflet`),O(`, `),o(`code`,null,`vue`),O(`, and `),o(`code`,null,`leaflet`),O(`. `)],-1),o(`li`,null,[O(` Import Leaflet’s stylesheet and give `),o(`code`,null,`LMap`),O(` a height. `)],-1),o(`li`,null,`Add a tile layer and a marker inside the map.`,-1)]])):(h(),a(`ol`,ci,[...t[21]||=[o(`li`,null,[O(` 安装 `),o(`code`,null,`vueleaflet`),O(`、`),o(`code`,null,`vue`),O(` 和 `),o(`code`,null,`leaflet`),O(`。 `)],-1),o(`li`,null,[O(`导入 Leaflet 样式表，并为 `),o(`code`,null,`LMap`),O(` 设置高度。`)],-1),o(`li`,null,`在地图中添加瓦片图层和标记。`,-1)]])),o(`a`,{class:`text-link`,href:n(C)(`/docs/#quick-start`)},[O(F(n(v)(`Read the full guide`,`阅读完整指南`))+` `,1),t[22]||=o(`span`,{"aria-hidden":`true`},`↗`,-1)],8,li)]),o(`div`,ui,[o(`div`,di,[t[23]||=o(`span`,null,`App.vue`,-1),o(`button`,{type:`button`,onClick:t[4]||=e=>I(n(`<script setup>
import { LMap, LTileLayer, LMarker, LPopup } from 'vueleaflet';
import 'leaflet/dist/leaflet.css';

const options = { center: [51.508, -0.111], zoom: 13 };
<\/script>

<template>
  <LMap id="my-map" :options="options" style="height: 360px">
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution: '© OpenStreetMap contributors' }"
    />
    <LMarker id="pin" :latlng="[51.508, -0.111]">
      <LPopup :options="{ content: 'Hello from vueleaflet' }" />
    </LMarker>
  </LMap>
</template>`),`example`)},F(N.value),1)]),s(Pe,{source:n(Fe),language:`vue`,label:n(v)(`Vue map example`,`Vue 地图示例代码`)},null,8,[`source`,`label`]),j.value===`example`?(h(),a(`p`,fi,F(P.value),1)):m(``,!0)])])]),o(`footer`,pi,[o(`div`,mi,[t[26]||=o(`a`,{class:`wordmark`,href:`#top`},[o(`img`,{src:`/mark.svg`,alt:``,width:`26`,height:`26`}),O(`vueleaflet`),o(`span`,null,`.`)],-1),o(`p`,null,F(n(v)(`Open source under the MIT license.`,`基于 MIT 许可证开源。`)),1),o(`nav`,{"aria-label":n(v)(`Project links`,`项目链接`)},[o(`a`,{href:n(C)(`/changelog/`)},F(n(v)(`Changelog`,`更新日志`)),9,gi),o(`a`,{href:_i},`GitHub ↗`),t[24]||=o(`a`,{href:`https://www.npmjs.com/package/vueleaflet`},`npm ↗`,-1),t[25]||=o(`a`,{href:`https://leafletjs.com/`},`Leaflet ↗`,-1)],8,hi)])])],64))}});E(`home`),A(xi).mount(`#app`);