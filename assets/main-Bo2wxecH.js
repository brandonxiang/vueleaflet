import{B as e,Bn as t,E as n,Fn as r,G as i,H as a,J as o,Lt as s,Mn as c,O as l,Q as u,U as d,Vt as f,W as p,Wt as m,Yt as h,_n as g,a as _,b as v,en as y,ft as b,gn as x,i as S,m as C,mt as w,n as T,nn as E,o as D,q as O,r as k,s as ee,t as te,tn as A,vn as j,x as M,yn as N,yr as P}from"./SitePreferences-BC94Hf2Z.js";import{A as F,C as ne,D as re,E as I,F as ie,I as L,L as R,M as z,N as ae,O as oe,P as se,R as B,S as V,T as ce,_ as le,a as H,b as U,c as ue,d as de,f as W,g as fe,h as pe,i as me,j as he,k as ge,l as G,m as _e,n as ve,o as K,p as q,r as ye,s as be,t as xe,u as J,v as Se,w as Ce,x as we,y as Te,z as Ee}from"./src-DJPXLGKw.js";import"./mark-DVDt3y87.js";import{n as De,r as Oe,t as ke}from"./quick-start-lfVlw_uV.js";var Ae={position:`topleft`,enterText:`<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 5V1h4m4 0h4v4m0 4v4H9m-4 0H1V9"/></svg>`,enterTitle:`Enter fullscreen`,exitText:`<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 1v4H1m8-4v4h4m0 4H9v4m-4 0V9H1"/></svg>`,exitTitle:`Exit fullscreen`,container:void 0,pseudo:!1},je=class extends B{static defaultOptions=Ae;onAdd(e){let t=L(`div`,`leaflet-control-fullscreen leaflet-bar`),n=this._link=L(`a`,``,t);return n.href=`#`,n.setAttribute(`role`,`button`),ie(n),this._target=this.options.container??e.getContainer(),this._fullscreen=!1,this._update(),ge(n),z(n,`click`,e=>{se(e),this.toggle()}),z(document,`fullscreenchange`,this._onFullscreenChange,this),t}onRemove(e){this.setFullscreen(!1),this._setPseudo(!1),he(document,`fullscreenchange`,this._onFullscreenChange,this)}isFullscreen(){return this._fullscreen}toggle(){return this.setFullscreen(!this._fullscreen)}setFullscreen(e){return e===this._fullscreen||(e?this.options.pseudo||!document.fullscreenEnabled?this._setPseudo(!0):this._target.requestFullscreen().catch(()=>this._setPseudo(!0)):this._pseudo?this._setPseudo(!1):document.fullscreenElement===this._target?document.exitFullscreen():this._setFullscreen(!1)),this}_setPseudo(e){this._pseudo=e,this._target.classList.toggle(`leaflet-pseudo-fullscreen`,e),(e?z:he)(document,`keydown`,this._onKeyDown,this),this._setFullscreen(e)}_onKeyDown(e){e.key===`Escape`&&!e.defaultPrevented&&this._setPseudo(!1)}_onFullscreenChange(){this._setFullscreen(document.fullscreenElement===this._target)}_setFullscreen(e){e!==this._fullscreen&&(this._fullscreen=e,this._update(),this._map.fire(e?`enterfullscreen`:`exitfullscreen`))}_update(){let e=this._link,{options:t}=this,n=this._map.translate(this._fullscreen?t.exitTitle:t.enterTitle);e.innerHTML=this._fullscreen?t.exitText:t.enterText,e.title=n,e.setAttribute(`aria-label`,n),this._map.getContainer().classList.toggle(`leaflet-fullscreen-on`,this._fullscreen)}},Me={collapsed:!0,collapseDelay:0,position:`topright`,title:`Layers`,autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction(e,t,n,r){return n<r?-1:+(r<n)}},Ne=class extends B{static initHooks=!0;static defaultOptions=Me;constructor(e,t,n){super(n),this._layerControlInputs=new Map,this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,this._needsUpdate=!1;for(let[t,n]of Object.entries(e??{}))this._addLayer(n,t);for(let[e,n]of Object.entries(t??{}))this._addLayer(n,e,!0);this.callInitHooks()}onAdd(e){this._initLayout(),this._update(),this._map=e,e.on(`zoomend`,this._checkDisabledLayers,this);for(let e of this._layers)e.layer.on(`add remove`,this._onLayerChange,this);return this.options.collapsed||e.on(`resize`,this._expandIfNotCollapsed,this),this._container}addTo(e){return super.addTo(e),this._expandIfNotCollapsed()}onRemove(e){e.off(`zoomend`,this._checkDisabledLayers,this);for(let e of this._layers)e.layer.off(`add remove`,this._onLayerChange,this);e.off(`resize`,this._expandIfNotCollapsed,this),e.off(`click`,this.collapse,this)}addBaseLayer(e,t){return this._addLayer(e,t),this._map?this._update():this}addOverlay(e,t){return this._addLayer(e,t,!0),this._map?this._update():this}removeLayer(e){return e.off(`add remove`,this._onLayerChange,this),this._layers=this._layers.filter(t=>t.layer!==e),this._map?this._update():this}expand(){clearTimeout(this._collapseDelayTimeout),this._container.classList.add(`leaflet-control-layers-expanded`),this._needsUpdate&&this._update(),this._section.style.height=``;let e=this._map.getSize().y-(this._container.offsetTop+50);return e<this._section.clientHeight?(this._section.classList.add(`leaflet-control-layers-scrollbar`),this._section.style.height=`${e}px`):this._section.classList.remove(`leaflet-control-layers-scrollbar`),this._checkDisabledLayers(),this}collapse(){return clearTimeout(this._collapseDelayTimeout),this.options.collapseDelay>0?this._collapseDelayTimeout=setTimeout(()=>{this._container.classList.remove(`leaflet-control-layers-expanded`)},this.options.collapseDelay):this._container.classList.remove(`leaflet-control-layers-expanded`),this}_initLayout(){let e=`leaflet-control-layers`,t=this._container=L(`div`,e),n=this.options.collapsed;ge(t),F(t);let r=L(`fieldset`,`${e}-list`);this._section=r;let i=this._layersLink=L(`a`,`${e}-toggle`,t);i.href=`#`,i.title=this._map.translate(this.options.title),i.setAttribute(`role`,`button`),ie(i),r.setAttribute(`aria-label`,i.title),r.tabIndex=-1,z(i,`click`,e=>{e.preventDefault();let t=document.activeElement===i;this._expandSafely(),t&&r.focus()}),n?(this._map.on(`click`,this.collapse,this),z(t,{pointerenter:this._expandSafely,pointerleave(e){e.pointerType!==`touch`&&this.collapse()}},this),z(r,`keydown`,n=>{n.key===`Escape`&&(clearTimeout(this._collapseDelayTimeout),t.classList.remove(`${e}-expanded`),i.focus(),n.preventDefault())})):this.expand(),this._baseLayersList=L(`div`,`${e}-base`,r),this._separator=L(`div`,`${e}-separator`,r),this._overlaysList=L(`div`,`${e}-overlays`,r),t.append(r)}_addLayer(e,t,n){this._map&&e.on(`add remove`,this._onLayerChange,this),this._layers.push({layer:e,name:t,overlay:n}),this.options.sortLayers&&this._layers.sort(((e,t)=>this.options.sortFunction(e.layer,t.layer,e.name,t.name))),this.options.autoZIndex&&e.setZIndex&&(this._lastZIndex++,e.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()}_update(){if(!this._container)return this;if(!this._container.classList.contains(`leaflet-control-layers-expanded`))return this._needsUpdate=!0,this;this._needsUpdate=!1,this._baseLayersList.replaceChildren(),this._overlaysList.replaceChildren(),this._layerControlInputs.clear();let e,t,n=0;for(let r of this._layers)this._addItem(r),t||=r.overlay,e||=!r.overlay,n+=+!r.overlay;return this.options.hideSingleBase&&(e&&=n>1,this._baseLayersList.style.display=e?``:`none`),this._separator.style.display=t&&e?``:`none`,this._checkDisabledLayers(),this}_onLayerChange(e){this._handlingClick||this._update();let t=this._layers.find(t=>t.layer===e.target),n=t.overlay?e.type===`add`?`overlayadd`:`overlayremove`:e.type===`add`?`baselayerchange`:null;n&&this._map.fire(n,t)}_addItem(e){let t=document.createElement(`label`),n=this._map.hasLayer(e.layer),r=document.createElement(`input`);r.type=e.overlay?`checkbox`:`radio`,r.className=`leaflet-control-layers-selector`,r.defaultChecked=n,e.overlay||(r.name=`leaflet-base-layers_${Ee(this)}`),this._layerControlInputs.set(r,e.layer),z(r,`click`,this._onInputClick,this);let i=document.createElement(`span`);i.innerHTML=` ${e.name}`;let a=document.createElement(`span`);return t.append(a),a.append(r,i),(e.overlay?this._overlaysList:this._baseLayersList).append(t),t}_onInputClick(){if(this._preventClick)return;let e=new Map;for(let[t,n]of this._layerControlInputs)e.set(n,e.get(n)||t.checked);let t=[],n=[];for(let[r,i]of e)i!==this._map.hasLayer(r)&&(i?t:n).push(r);this._handlingClick=!0;for(let e of n)this._map.removeLayer(e);for(let e of t)this._map.addLayer(e);this._handlingClick=!1;for(let[t,n]of e)if(n!==this._map.hasLayer(t)){this._update();break}}_checkDisabledLayers(){let e=this._map.getZoom();for(let[t,n]of this._layerControlInputs){let r=n.options;t.disabled=r.minZoom!==void 0&&e<r.minZoom||r.maxZoom!==void 0&&e>r.maxZoom}}_expandIfNotCollapsed(){return this._map&&!this.options.collapsed&&this.expand(),this}_expandSafely(){let e=this._section;this._preventClick=!0,z(e,`click`,ae),this.expand(),setTimeout(()=>{he(e,`click`,ae),this._preventClick=!1})}},Pe={position:`bottomleft`,maxWidth:100,metric:!0,imperial:!0,updateWhenIdle:!1},Fe=class extends B{static defaultOptions=Pe;onAdd(e){let t=`leaflet-control-scale`,n=L(`div`,t),r=this.options;return this._addScales(r,`${t}-line`,n),e.whenReady(this._update,this),n}getEvents(){return{[this.options.updateWhenIdle?`moveend`:`move`]:this._update}}_addScales(e,t,n){e.metric&&(this._mScale=L(`div`,t,n)),e.imperial&&(this._iScale=L(`div`,t,n))}_update(){let e=this._map,t=e.getSize().y/2,n=e.distance(e.containerPointToLatLng([0,t]),e.containerPointToLatLng([this.options.maxWidth,t]));this._updateScales(n)}_updateScales(e){this.options.metric&&e&&this._updateMetric(e),this.options.imperial&&e&&this._updateImperial(e)}_updateMetric(e){let t=this._getRoundNum(e),n=t<1e3?`${t} m`:`${t/1e3} km`;this._updateScale(this._mScale,n,t/e)}_updateImperial(e){let t=e*3.2808399,n=t>5280,r=n?t/5280:t,i=this._getRoundNum(r);this._updateScale(this._iScale,`${i} ${n?`mi`:`ft`}`,i/r)}_updateScale(e,t,n){e.style.width=`${Math.round(this.options.maxWidth*n)}px`,e.textContent=t}_getRoundNum(e){let t=e<1?Math.floor(Math.log10(e)):`${Math.floor(e)}`.length-1,n=e/10**t;return n=n>=10?10:n>=5?5:n>=3?3:n>=2?2:1,t<0?n/10**-t:n*10**t}},Ie=class extends ne{static wrapLng=void 0;static transformation=new re(1,0,-1,0);static resolutions=[];static scale(e){let t=this.resolutions,n=Math.min(Math.max(Math.floor(e),0),t.length-2);return(t[n]/t[n+1])**(e-n)/t[n]}static zoom(e){let t=this.resolutions,n=0;for(;n<t.length-2&&t[n+1]*e>=1;)n++;return n+Math.log(t[n]*e)/Math.log(t[n]/t[n+1])}},Le=class extends Ce{static projection=ce;static transformation=new re(1,0,-1,0);static scale(e){return 2**e}static zoom(e){return Math.log(e)/Math.LN2}static distance(e,t){let n=t.lng-e.lng,r=t.lat-e.lat;return Math.sqrt(n*n+r*r)}static infinite=!0},Re={iconSize:[12,12],html:!1,bgPos:null,className:`leaflet-div-icon`},ze=class extends Te{static defaultOptions=Re;createIcon(e){let t=e instanceof HTMLDivElement?e:document.createElement(`div`),n=this.options;n.html instanceof Element?t.replaceChildren(n.html):t.innerHTML=n.html===!1?``:n.html;let r=n.bgPos&&new R(n.bgPos);return t.style.backgroundPosition=r?`${-r.x}px ${-r.y}px`:``,this._setIconStyles(t,`icon`),t}createShadow(){return null}},Be=u({__name:`LLayerGroup`,props:{options:{type:Object,required:!1}},setup(e){let t=e,n=w(_e,null),i=pe(n),a=r(null);return h(_e,i),s(()=>{let e=new U(void 0,t.options);a.value=e,i.setTarget(e),n?.addLayer(e)}),f(()=>{a.value&&n?.removeLayer(a.value),i.clearTarget()}),(e,t)=>A(e.$slots,`default`)}}),Ve=u({__name:`LTooltip`,props:{latlng:[Array,Object],options:Object},setup(e,{slots:n}){let r=e,i=de(r,()=>new we(r.options),(e,t)=>(e.bindTooltip(t),()=>{t.remove(),e.getTooltip()===t&&e.unbindTooltip()}));return(e,r)=>t(i)&&n.default?(m(),d(l,{key:0,to:t(i)},[A(e.$slots,`default`)],8,[`to`])):p(``,!0)}}),Y=e=>{let t=w(_e,null),n=r(null);return s(()=>{let r=e();n.value=r,t?.addControl?.(r)}),f(()=>{n.value&&t?.removeControl?.(n.value)}),n},He=u({__name:`LControlLayers`,props:{baseLayers:{type:Object,required:!1},overlays:{type:Object,required:!1},options:{type:Object,required:!1}},setup(e){let t=e;return Y(()=>new Ne(t.baseLayers,t.overlays,t.options)),(e,t)=>null}}),Ue=u({__name:`LControlScale`,props:{options:{type:Object,required:!1}},setup(e){let t=e;return Y(()=>new Fe(t.options)),(e,t)=>null}}),We=u({__name:`LControlFullscreen`,props:{options:Object},setup(e){let t=e;return Y(()=>new je(t.options)),(e,t)=>null}}),Ge=u({__name:`LControl`,props:{position:{type:String,required:!1,default:`topright`}},setup(e){let t=e,n=x(),i=r(null);return Y(()=>new class extends B{onAdd(){let e=L(`div`,`vueleaflet-control`);return i.value=e,ge(e),F(e),n.default&&C(b(`div`,void 0,n.default()),e),e}onRemove(){i.value&&=(C(null,i.value),null)}}({position:t.position})),f(()=>{i.value&&C(null,i.value)}),(e,t)=>null}}),Ke={class:`demo-controls`},qe=[`aria-label`],Je=[`aria-pressed`,`onClick`],Ye={"aria-live":`polite`},Xe=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Ze=u({__name:`GeoJsonZones`,props:{locale:{},translate:{}},setup(e){let r=e,s=(e,t)=>r.locale===`zh-CN`?t:e,l=[{id:`west-end`,name:s(`West End`,`伦敦西区`),sites:12,color:`#126a57`},{id:`south-bank`,name:s(`South Bank`,`南岸`),sites:8,color:`#a54418`},{id:`city`,name:s(`City of London`,`伦敦城`),sites:16,color:`#5144a0`}],u=[[[-.155,51.505],[-.126,51.508],[-.123,51.52],[-.149,51.523],[-.155,51.505]],[[-.127,51.497],[-.097,51.499],[-.099,51.507],[-.109,51.507],[-.126,51.502],[-.127,51.497]],[[-.111,51.511],[-.083,51.507],[-.074,51.518],[-.1,51.524],[-.111,51.511]]],d={type:`FeatureCollection`,features:l.map((e,t)=>({type:`Feature`,id:e.id,properties:e,geometry:{type:`Polygon`,coordinates:[u[t]]}}))},f={translate:r.translate,center:[51.5105,-.116],zoom:12,scrollWheelZoom:!1},p=c(l[0]),h=new Map;function g(e){h.get(p.value.id)?.setStyle({fillOpacity:.22,weight:2}),p.value=e,h.get(e.id)?.setStyle({fillOpacity:.49,weight:3})}let _={style:e=>({color:e?.properties.color,fillOpacity:e?.id===p.value.id?.49:.22,weight:e?.id===p.value.id?3:2}),onEachFeature(e,t){let n=e.properties,r=t;h.set(n.id,r),r.bindTooltip(n.name,{sticky:!0}),r.on(`pointerover`,()=>r.setStyle({fillOpacity:.6})),r.on(`pointerout`,()=>r.setStyle({fillOpacity:p.value.id===n.id?.49:.22})),r.on(`click`,()=>g(n))}};return(e,r)=>(m(),i(n,null,[o(t(q),{id:`geojson-example`,options:f,style:{height:`350px`},role:`region`,"aria-label":s(`London GeoJSON planning zones`,`伦敦 GeoJSON 规划区域地图`)},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Xe}},null,8,[`options`]),o(t(me),{geojson:d,options:_})]),_:1},8,[`aria-label`]),a(`div`,Ke,[a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":s(`Select a zone`,`选择区域`)},[(m(),i(n,null,y(l,e=>a(`button`,{key:e.id,type:`button`,"aria-pressed":p.value.id===e.id,onClick:t=>g(e)},P(e.name),9,Je)),64))],8,qe),a(`p`,Ye,[a(`strong`,null,P(p.value.name),1),O(` · `+P(s(`${p.value.sites} sample sites`,`${p.value.sites} 个示例地点`)),1)]),a(`small`,null,P(s(`Illustrative planning zones, not official boundaries.`,`这些规划区域仅供演示，不代表官方边界。`)),1)])],64))}}),Qe=`<script setup lang="ts">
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
`,$e={class:`demo-controls`},et={class:`demo-range`,for:`delivery-radius`},tt={class:`demo-buttons`},nt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,rt=u({__name:`DeliveryRadius`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u=[51.506,-.111],d={translate:s.translate,center:u,zoom:13,scrollWheelZoom:!1},f=c(u),p=c(850),h=e(()=>({radius:p.value,color:`#19644b`,weight:3,fillOpacity:.23,interactive:!1})),g={draggable:!0,title:l(`Drag the shop pin`,`拖动店铺标记`),alt:l(`Shop location`,`店铺位置`)};function _(e){let{lat:t,lng:n}=e.target.getLatLng();f.value=[t,n]}function v(e){`latlng`in e&&(f.value=[e.latlng.lat,e.latlng.lng])}function y(){f.value=u,p.value=850}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`delivery-example`,options:d,style:{height:`350px`},role:`region`,"aria-label":l(`Shop delivery radius map`,`店铺配送范围地图`),onClick:v},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:nt}},null,8,[`options`]),o(t(ue),{latlng:f.value,options:h.value},null,8,[`latlng`,`options`]),o(t(W),{id:`delivery-shop`,position:f.value,options:g,onDragend:_},null,8,[`position`])]),_:1},8,[`aria-label`]),a(`div`,$e,[a(`label`,et,[a(`span`,null,[O(P(l(`Delivery radius`,`配送半径`))+` `,1),a(`output`,null,P(p.value)+` `+P(l(`m`,`米`)),1)]),N(a(`input`,{id:`delivery-radius`,"onUpdate:modelValue":r[0]||=e=>p.value=e,type:`range`,min:`200`,max:`1800`,step:`50`},null,512),[[M,p.value,void 0,{number:!0}]])]),a(`div`,tt,[a(`button`,{type:`button`,onClick:y},P(l(`Reset shop and radius`,`重置店铺位置和半径`)),1)]),a(`small`,null,P(l(`Drag the pin or click the map to move the shop. The circle shows straight-line distance, not driving distance.`,`拖动标记或点击地图可移动店铺。圆形表示直线距离，而非驾车距离。`)),1)])],64))}}),it=`<script setup lang="ts">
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
`,at={class:`demo-controls`},ot={class:`demo-range`,for:`history-opacity`},st=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,ct=u({__name:`HistoricalOverlay`,props:{locale:{},translate:{}},setup(e){let s=e,l=(e,t)=>s.locale===`zh-CN`?t:e,u={translate:s.translate,center:[51.5085,-.111],zoom:13,scrollWheelZoom:!1},d=[[51.497,-.134],[51.52,-.088]],f=c(65),p={opacity:f.value/100,alt:l(`Illustrative historical-style London map`,`伦敦仿历史地图插图`)},h=r();function _(e){h.value=e.target,h.value.setOpacity(f.value/100)}return g(f,e=>h.value?.setOpacity(e/100)),(e,r)=>(m(),i(n,null,[o(t(q),{id:`history-example`,options:u,style:{height:`350px`},role:`region`,"aria-label":l(`Illustrated historical map over modern London`,`叠加仿历史插图的现代伦敦地图`)},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:st}},null,8,[`options`]),o(t(ye),{url:`/london-sketch.svg`,bounds:d,options:p,onAdd:_,onRemove:r[0]||=e=>h.value=void 0}),o(t(Ge),{position:`topright`},{default:j(()=>[a(`button`,{type:`button`,class:`demo-map-button`,onClick:r[1]||=e=>f.value=0},P(l(`Modern map only`,`仅显示现代地图`)),1)]),_:1})]),_:1},8,[`aria-label`]),a(`div`,at,[a(`label`,ot,[a(`span`,null,[O(P(l(`Overlay opacity`,`叠加层不透明度`))+` `,1),a(`output`,null,P(f.value)+`%`,1)]),N(a(`input`,{id:`history-opacity`,"onUpdate:modelValue":r[2]||=e=>f.value=e,type:`range`,min:`0`,max:`100`,step:`5`},null,512),[[M,f.value,void 0,{number:!0}]])]),a(`small`,null,P(l(`The overlay is a schematic drawing made for this demo, not an archival map.`,`叠加层为本示例绘制的示意图，并非历史档案地图。`)),1)])],64))}}),lt=`<script setup lang="ts">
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
`,ut={class:`demo-controls`},dt={class:`demo-filters`},ft=[`value`],pt=[`disabled`],mt={"aria-live":`polite`},ht=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,gt=u({__name:`CoffeeMap`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u=[{id:`wifi`,label:`Wi-Fi`},{id:`outdoor`,label:l(`Outdoor seating`,`户外座位`)}],f=[{id:`market`,name:l(`Market Street Coffee`,`市场街咖啡馆`),point:[47.6095,-122.3415],amenities:[`wifi`,`outdoor`]},{id:`pine`,name:l(`Pine & Press`,`松林咖啡馆`),point:[47.613,-122.3374],amenities:[`wifi`]},{id:`harbor`,name:l(`Harbor Roasters`,`港湾烘焙咖啡馆`),point:[47.6063,-122.3398],amenities:[`outdoor`]},{id:`union`,name:l(`Union Espresso`,`联合意式咖啡馆`),point:[47.6091,-122.3307],amenities:[`wifi`]},{id:`garden`,name:l(`Garden Cup`,`花园咖啡馆`),point:[47.615,-122.3339],amenities:[`outdoor`,`wifi`]},{id:`corner`,name:l(`Corner Kettle`,`街角咖啡馆`),point:[47.604,-122.3327],amenities:[]}],p={translate:s.translate,center:[47.6095,-122.336],zoom:14,scrollWheelZoom:!1},h=c([]),g=e(()=>f.filter(e=>h.value.every(t=>e.amenities.includes(t)))),_=f.length;function b(e){let t=document.createElement(`div`),n=document.createElement(`strong`);n.textContent=e.name;let r=u.filter(({id:t})=>e.amenities.includes(t)).map(({label:e})=>e);return t.append(n,document.createElement(`br`),r.join(` · `)||l(`No listed amenities`,`暂无设施信息`)),t}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`coffee-example`,options:p,style:{height:`350px`},role:`region`,"aria-label":l(`Coffee shop map of Seattle`,`西雅图咖啡馆地图`)},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:ht}},null,8,[`options`]),o(t(Be),null,{default:j(()=>[(m(!0),i(n,null,y(g.value,e=>(m(),d(t(W),{id:e.id,key:e.id,position:e.point,options:{title:e.name,alt:e.name}},{default:j(()=>[o(t(G),{options:{content:b(e)}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1})]),_:1},8,[`aria-label`]),a(`div`,ut,[a(`fieldset`,dt,[a(`legend`,null,P(l(`Filter by amenities`,`按设施筛选`)),1),(m(),i(n,null,y(u,e=>a(`label`,{key:e.id},[N(a(`input`,{"onUpdate:modelValue":r[0]||=e=>h.value=e,type:`checkbox`,value:e.id},null,8,ft),[[v,h.value]]),O(` `+P(e.label),1)])),64)),a(`button`,{type:`button`,disabled:!h.value.length,onClick:r[1]||=e=>h.value=[]},P(l(`Clear filters`,`清除筛选`)),9,pt)]),a(`p`,mt,P(l(`Showing ${g.value.length} of ${t(_)} sample cafés`,`显示 ${g.value.length} / ${t(_)} 家示例咖啡馆`)),1),a(`small`,null,P(l(`Click a pin to see the café’s amenities. Names and locations are fictional.`,`点击标记查看咖啡馆设施。名称和位置均为虚构。`)),1)])],64))}}),_t=`<script setup lang="ts">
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
`,vt={class:`demo-controls`},yt=[`aria-label`],bt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,xt=u({__name:`CampusGuide`,props:{locale:{},translate:{}},setup(e){let r=e,s=(e,t)=>r.locale===`zh-CN`?t:e,c={translate:r.translate,center:[51.7585,-1.2605],zoom:16,scrollWheelZoom:!1},l=[[51.75914,-1.26275],[51.7592,-1.25857],[51.75746,-1.25842],[51.75738,-1.26258]];function u(e,t,[n,r],i){let a=document.createElement(`div`),o=document.createElement(`strong`);return o.textContent=e,a.append(o,document.createElement(`br`),t),new fe([[n-18e-5,r-3e-4],[n+18e-5,r+3e-4]],{color:i,weight:2,fillOpacity:.45}).bindPopup(a)}let d=new U([u(s(`Alder Hall`,`桤木教学楼`),s(`Teaching · lecture rooms`,`教学 · 阶梯教室`),[51.7587,-1.2618],`#175f46`),u(s(`Fern Studio`,`蕨草工作室`),s(`Teaching · design workshops`,`教学 · 设计工坊`),[51.75805,-1.26065],`#175f46`)]),f=new U([u(s(`Orchard Café`,`果园咖啡馆`),s(`Dining · coffee and snacks`,`餐饮 · 咖啡与小吃`),[51.75853,-1.26005],`#98500f`),u(s(`Common Table`,`共享餐厅`),s(`Dining · food hall`,`餐饮 · 美食广场`),[51.75783,-1.26156],`#98500f`)]),p=new U([u(s(`North Lot`,`北停车场`),s(`Parking · visitor bays`,`停车 · 访客车位`),[51.75892,-1.2593],`#4e4aa2`),u(s(`South Lot`,`南停车场`),s(`Parking · accessible bays`,`停车 · 无障碍车位`),[51.75772,-1.25925],`#4e4aa2`)]),h={[s(`Teaching`,`教学`)]:d,[s(`Dining`,`餐饮`)]:f,[s(`Parking`,`停车`)]:p},g=!1;function _(e){g||(g=!0,e.target.addLayer(d).addLayer(f))}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`campus-example`,options:c,style:{height:`350px`},role:`region`,"aria-label":s(`Fictional campus map with a layer switcher`,`带图层切换器的虚构校园地图`),onLayeradd:_},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:bt}},null,8,[`options`]),o(t(be),{latlngs:l,options:{color:`#253b32`,weight:2,dashArray:`5 7`,fill:!1,interactive:!1}}),o(t(He),{overlays:h,options:{collapsed:!1}})]),_:1},8,[`aria-label`]),a(`div`,vt,[a(`p`,null,P(s(`Use the map’s checkboxes to show or hide teaching, dining, and parking. Click a footprint to see what it represents.`,`使用地图上的复选框来显示或隐藏教学区、餐饮区和停车区。点击建筑区域查看用途。`)),1),a(`ul`,{class:`component-tags`,"aria-label":s(`Layer colors`,`图层颜色`)},[a(`li`,null,P(s(`Green · Teaching`,`绿色 · 教学`)),1),a(`li`,null,P(s(`Amber · Dining`,`琥珀色 · 餐饮`)),1),a(`li`,null,P(s(`Purple · Parking`,`紫色 · 停车`)),1)],8,yt),a(`small`,null,P(s(`This sample campus and its buildings are fictional.`,`此示例中的校园和建筑均为虚构。`)),1)])],64))}}),St=`<script setup lang="ts">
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
`,Ct={class:`demo-controls`},wt=[`aria-label`],Tt=[`aria-pressed`,`onClick`],Et={"aria-live":`polite`},Dt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Ot=u({__name:`TrailComparison`,props:{locale:{},translate:{}},setup(e){let r=e,s=(e,t)=>r.locale===`zh-CN`?t:e,l={translate:r.translate,center:[54.579,-3.131],zoom:12,scrollWheelZoom:!1},u=[[54.5961,-3.1388],[54.5934,-3.1358],[54.5892,-3.1332],[54.5852,-3.1305],[54.5814,-3.1307],[54.5772,-3.1325]],f=[...u,[54.5734,-3.1303],[54.5691,-3.1263],[54.5659,-3.1227],[54.5629,-3.1162]],p=[{id:`shore`,name:s(`Lakeside walk`,`湖畔步道`),color:`#176447`,points:u,stops:[{label:s(`Start · Keswick`,`起点 · 凯西克`),index:0},{label:s(`Finish · Lakeside viewpoint`,`终点 · 湖畔观景点`),index:u.length-1}]},{id:`woodland`,name:s(`Woodland extension`,`林地延伸步道`),color:`#5144a0`,points:f,stops:[{label:s(`Start · Keswick`,`起点 · 凯西克`),index:0},{label:s(`Waypoint · Lakeside viewpoint`,`途经 · 湖畔观景点`),index:u.length-1},{label:s(`Finish · Woodland viewpoint`,`终点 · 林地观景点`),index:f.length-1}]}],h=c(p[0]);function g(e){return`${(e.slice(1).reduce((t,n,r)=>t+new I(e[r]).distanceTo(new I(n)),0)/1e3).toFixed(1)} ${s(`km`,`公里`)}`}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`trails-example`,options:l,style:{height:`350px`},role:`region`,"aria-label":s(`Compare two example trails near Derwentwater`,`对比德文特湖附近的两条示例步道`)},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Dt}},null,8,[`options`]),o(t(K),{latlngs:h.value.points,options:{color:h.value.color,weight:5}},null,8,[`latlngs`,`options`]),(m(!0),i(n,null,y(h.value.stops,e=>(m(),d(t(W),{id:`${h.value.id}-${e.index}`,key:`${h.value.id}-${e.index}`,position:h.value.points[e.index],options:{title:e.label,alt:e.label}},{default:j(()=>[o(t(Ve),{options:{content:e.label,direction:`top`}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128)),o(t(Ue),{options:{imperial:!1}})]),_:1},8,[`aria-label`]),a(`div`,Ct,[a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":s(`Compare routes`,`对比路线`)},[(m(),i(n,null,y(p,e=>a(`button`,{key:e.id,type:`button`,"aria-pressed":e.id===h.value.id,onClick:t=>h.value=e},P(e.name)+` · `+P(g(e.points)),9,Tt)),64))],8,wt),a(`p`,Et,[a(`strong`,null,P(h.value.name),1),O(` · `+P(g(h.value.points))+` · `+P(s(`${h.value.stops.length} marked stops`,`${h.value.stops.length} 个标记点`)),1)]),a(`small`,null,P(s(`Hover or focus a pin to view its label. Distances follow the sample lines; these are not navigation routes.`,`悬停或聚焦标记可查看标签。距离沿示意线计算，这些路线不用于导航。`)),1)])],64))}}),kt=`<script setup lang="ts">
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
`,At={class:`demo-controls`},jt={class:`demo-buttons`},Mt={class:`demo-range`,for:`bus-time`},Nt={"aria-hidden":`true`},Pt=[`value`],X=60,Ft=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,It=u({__name:`BusPlayback`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u=[{name:l(`Van Ness`,`范内斯站`),point:[37.7751,-122.4193]},{name:l(`Civic Center`,`市政中心站`),point:[37.7792,-122.4137]},{name:l(`Powell Street`,`鲍威尔街站`),point:[37.7841,-122.4077]},{name:l(`Montgomery Street`,`蒙哥马利街站`),point:[37.7891,-122.4011]},{name:l(`Embarcadero`,`内河码头站`),point:[37.7929,-122.3968]}],p=u.map(e=>e.point),h=[{id:`bus-12`,name:l(`Bus 12`,`12 路公交`),offset:0,icon:new Se({color:`#176447`})},{id:`bus-27`,name:l(`Bus 27`,`27 路公交`),offset:18,icon:new Se({color:`#92400e`})}],g=X/(u.length-1),_={translate:s.translate,center:[37.784,-122.408],zoom:13,scrollWheelZoom:!1},v=c(0),b=c(!1),x=0,S,C=e(()=>h.map(e=>{let t=Math.min((v.value+e.offset)/g,u.length-1),n=Math.min(Math.floor(t),u.length-2),r=t-n,[i,a]=[u[n].point,u[n+1].point],o=[i[0]+(a[0]-i[0])*r,i[1]+(a[1]-i[1])*r],s=t<u.length-1?l(`Next stop: ${u[n+1].name}`,`下一站：${u[n+1].name}`):l(`At the terminus`,`已到终点站`),c=(a[1]-i[1])*Math.cos(i[0]*Math.PI/180),d=Math.atan2(c,a[0]-i[0])*180/Math.PI;return{...e,position:o,status:s,rotation:d}}));function w(e){v.value=Math.min(X,v.value+(e-(S??e))*.004),S=e,v.value<X?x=requestAnimationFrame(w):T()}function T(){cancelAnimationFrame(x),S=void 0,b.value=!1}function E(){if(b.value)return T();v.value===X&&(v.value=0),b.value=!0,x=requestAnimationFrame(w)}function D(e){T(),v.value=e.target.valueAsNumber}return f(T),(e,r)=>(m(),i(n,null,[o(t(q),{id:`bus-example`,options:_,style:{height:`350px`},role:`region`,"aria-label":l(`Simulated bus movement along Market Street`,`市场街公交车模拟运行地图`)},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ft}},null,8,[`options`]),o(t(K),{latlngs:t(p),options:{color:`#176447`,weight:5,opacity:.8}},null,8,[`latlngs`]),(m(!0),i(n,null,y(C.value,e=>(m(),d(t(W),{key:e.id,id:e.id,position:e.position,options:{title:e.name,alt:e.name,icon:e.icon,rotation:e.rotation}},{default:j(()=>[o(t(G),null,{default:j(()=>[O(P(e.name)+` · `+P(e.status),1)]),_:2},1024)]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1},8,[`aria-label`]),a(`div`,At,[a(`div`,jt,[a(`button`,{type:`button`,onClick:E},P(b.value?l(`Pause`,`暂停`):l(`Play`,`播放`)),1)]),a(`label`,Mt,[a(`span`,null,[O(P(l(`Simulation time`,`模拟时间`))+` `,1),a(`span`,Nt,P(Math.floor(v.value))+` / `+P(X)+` `+P(l(`s`,`秒`)),1)]),a(`input`,{id:`bus-time`,type:`range`,min:`0`,max:X,value:Math.floor(v.value),onInput:D},null,40,Pt)]),a(`small`,null,P(l(`Two buses follow a sample corridor at 4× speed. Click a bus for its next stop. No live transit data is used.`,`两辆公交车以 4 倍速度沿示例路线运行。点击车辆查看下一站。本示例不使用实时公交数据。`)),1)])],64))}}),Lt=`<script setup lang="ts">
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
`,Rt={class:`demo-controls`},zt=[`aria-label`],Bt=[`aria-pressed`,`onClick`],Vt=[`aria-label`],Ht=[`aria-pressed`,`onClick`],Ut={"aria-live":`polite`},Wt=440,Z=240,Gt=76,Kt=u({__name:`IndoorGuide`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u=[{name:l(`Ground floor`,`一层`),rooms:[{name:l(`Welcome desk`,`服务台`),description:l(`Tickets, information and accessible entry.`,`提供售票、咨询和无障碍入口。`),x:18,y:22,width:130},{name:l(`Main gallery`,`主展厅`),description:l(`Start here for the museum highlights.`,`从这里开始参观博物馆的重点展品。`),x:164,y:22,width:258},{name:l(`Museum shop`,`博物馆商店`),description:l(`Books, prints and gifts.`,`出售书籍、版画和礼品。`),x:18,y:142,width:168},{name:l(`Courtyard café`,`庭院咖啡馆`),description:l(`Seating and refreshments beside the courtyard.`,`庭院旁设有座位，提供饮品和小食。`),x:202,y:142,width:220}]},{name:l(`First floor`,`二层`),rooms:[{name:l(`Design gallery`,`设计展厅`),description:l(`Furniture, posters and industrial design.`,`展出家具、海报与工业设计作品。`),x:18,y:22,width:235},{name:l(`Reading room`,`阅览室`),description:l(`A quiet room for the museum’s reference collection.`,`安静阅读博物馆参考资料的空间。`),x:269,y:22,width:153},{name:l(`Workshop`,`工作坊`),description:l(`Hands-on sessions and school visits.`,`提供动手体验和学校团体参观。`),x:18,y:142,width:210},{name:l(`Print archive`,`版画档案室`),description:l(`Rotating selections from the print collection.`,`定期轮换展出版画藏品。`),x:244,y:142,width:178}]}],f=[[0,0],[Z,Wt]],p={translate:s.translate,crs:Le,center:[Z/2,Wt/2],zoom:-1,minZoom:-3,maxZoom:2,zoomSnap:.25,zoomDelta:.5,scrollWheelZoom:!1,attributionControl:!1},h=new ze({className:``,iconSize:[16,16],iconAnchor:[8,8],popupAnchor:[0,-8],html:`<span aria-hidden="true" style="display:block;width:16px;height:16px;background:#176447;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #176447"></span>`}),g=c(0),_=e(()=>u[g.value]),v=c(0),b=e(()=>_.value.rooms[v.value]),x=e(()=>{let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`);t.setAttribute(`viewBox`,`0 0 ${Wt} ${Z}`),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,l(`${_.value.name} museum floor plan`,`博物馆${_.value.name}平面图`));function n(n,r,i,a,o,s){let c=document.createElementNS(e,`rect`);for(let[e,t]of Object.entries({x:n,y:r,width:i,height:a,fill:o,stroke:s,"stroke-width":2,rx:3}))c.setAttribute(e,String(t));t.append(c)}n(1,1,438,238,g.value===0?`#fbf4e0`:`#e8edf9`,`#425a50`);for(let r of _.value.rooms){n(r.x,r.y,r.width,Gt,`#f8fcf6`,`#8b9f93`);let i=document.createElementNS(e,`text`);i.setAttribute(`x`,String(r.x+r.width/2)),i.setAttribute(`y`,String(r.y+27)),i.setAttribute(`text-anchor`,`middle`),i.setAttribute(`font-family`,`system-ui, sans-serif`),i.setAttribute(`font-size`,`14`),i.setAttribute(`fill`,`#20352e`),i.textContent=r.name,t.append(i)}return t});function S(e){return[Z-(e.y+50),e.x+e.width/2]}function C(e){g.value=e,v.value=0}let w=!1;function T(e){if(w)return;w=!0;let t=e.target,n=()=>t.fitBounds(f,{padding:[20,20],maxZoom:0,animate:!1});n(),t.on(`resize`,n),t.once(`unload`,()=>t.off(`resize`,n))}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`indoor-example`,options:p,style:{height:`350px`},role:`region`,"aria-label":l(`Indoor map of a fictional museum`,`虚构博物馆的室内地图`),onLayeradd:T},{default:j(()=>[(m(),d(t(ve),{key:g.value,svg:x.value,bounds:f},null,8,[`svg`])),(m(!0),i(n,null,y(_.value.rooms,(e,n)=>(m(),d(t(W),{key:`${g.value}-${n}`,id:`museum-room-${g.value}-${n}`,position:S(e),options:{icon:t(h),title:e.name},onClick:e=>v.value=n},{default:j(()=>[o(t(G),{options:{content:e.description}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`,`onClick`]))),128))]),_:1},8,[`aria-label`]),a(`div`,Rt,[a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":l(`Museum floors`,`博物馆楼层`)},[(m(),i(n,null,y(u,(e,t)=>a(`button`,{key:e.name,type:`button`,"aria-pressed":g.value===t,onClick:e=>C(t)},P(e.name),9,Bt)),64))],8,zt),a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":l(`Rooms on this floor`,`本层房间`)},[(m(!0),i(n,null,y(_.value.rooms,(e,t)=>(m(),i(`button`,{key:e.name,type:`button`,"aria-pressed":v.value===t,onClick:e=>v.value=t},P(e.name),9,Ht))),128))],8,Vt),a(`p`,Ut,[a(`strong`,null,P(b.value.name),1),O(` · `+P(b.value.description),1)]),a(`small`,null,P(l(`The floor plans are drawn as SVG. This demo uses local building coordinates, not map tiles.`,`楼层平面图用 SVG 绘制。本示例使用建筑本地坐标，不加载地图瓦片。`)),1)])],64))}}),qt=`<script setup lang="ts">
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
`,Jt={class:`demo-controls`},Yt={class:`demo-buttons`},Xt={"aria-live":`polite`},Zt={key:0,class:`demo-export`},Qt=[`value`],$t={role:`status`},en=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,tn=u({__name:`BoundsExport`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u={translate:s.translate,center:[51.508,-.11],zoom:13,minZoom:11,maxBounds:[[51.43,-.28],[51.62,.04]],maxBoundsViscosity:1,scrollWheelZoom:!1,doubleClickZoom:!1},f=c(),h=c(),_=c(),v=c(``),y=e(()=>{if(!f.value||!h.value)return;let[e,t]=[f.value,h.value],n=Math.min(e[0],t[0]),r=Math.max(e[0],t[0]),i=Math.min(e[1],t[1]),a=Math.max(e[1],t[1]);if(n!==r&&i!==a)return[[n,i],[r,a]]}),b=e(()=>{if(!y.value)return``;let[[e,t],[n,r]]=y.value;return JSON.stringify({type:`Feature`,properties:{},geometry:{type:`Polygon`,coordinates:[[[t,e],[r,e],[r,n],[t,n],[t,e]]]}},null,2)});g(b,()=>{v.value=``});function x(e,t){return[Number(e.toFixed(6)),Number(t.toFixed(6))]}function S(e){if(!(`latlng`in e))return;let t=x(e.latlng.lat,e.latlng.lng);!f.value||h.value?(f.value=t,h.value=void 0):h.value=t}function C(e,t){let{lat:n,lng:r}=t.target.getLatLng();(e===`first`?f:h).value=x(n,r)}function w(){f.value=h.value=void 0}function T(){f.value=[51.502,-.121],h.value=[51.514,-.099]}async function E(){let e=b.value;if(e)try{await navigator.clipboard.writeText(e),b.value===e&&(v.value=l(`GeoJSON copied.`,`GeoJSON 已复制。`))}catch{if(b.value!==e)return;_.value?.focus(),_.value?.select(),v.value=l(`Clipboard unavailable. The GeoJSON is selected for manual copying.`,`剪贴板不可用，已选中 GeoJSON 以便手动复制。`)}}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`selection-example`,options:u,style:{height:`350px`},role:`region`,"aria-label":l(`Draw a rectangle on a London map`,`在伦敦地图上绘制矩形`),onClick:S},{default:j(()=>[o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:en}},null,8,[`options`]),y.value?(m(),d(t(H),{key:0,"lat-lng-bounds":y.value,options:{color:`#176447`,weight:3,fillOpacity:.2,interactive:!1}},null,8,[`lat-lng-bounds`])):p(``,!0),f.value?(m(),d(t(W),{key:1,id:`selection-first`,position:f.value,options:{draggable:!0,title:l(`Drag corner A`,`拖动角点 A`)},onDragend:r[0]||=e=>C(`first`,e)},null,8,[`position`,`options`])):p(``,!0),h.value?(m(),d(t(W),{key:2,id:`selection-second`,position:h.value,options:{draggable:!0,title:l(`Drag corner B`,`拖动角点 B`)},onDragend:r[1]||=e=>C(`second`,e)},null,8,[`position`,`options`])):p(``,!0)]),_:1},8,[`aria-label`]),a(`div`,Jt,[a(`div`,Yt,[a(`button`,{type:`button`,onClick:T},P(l(`Use sample bounds`,`使用示例范围`)),1),f.value?(m(),i(`button`,{key:0,type:`button`,onClick:w},P(l(`Clear selection`,`清除选区`)),1)):p(``,!0),b.value?(m(),i(`button`,{key:1,type:`button`,onClick:E},P(l(`Copy GeoJSON`,`复制 GeoJSON`)),1)):p(``,!0)]),a(`p`,Xt,P(y.value?l(`Drag either pin to adjust the rectangle, or click the map to start over.`,`拖动任一标记调整矩形，或重新点击地图以开始新选区。`):h.value?l(`Drag a pin so the rectangle has both width and height.`,`拖动标记，使矩形同时具有宽度和高度。`):f.value?l(`Click a second corner.`,`点击第二个角点。`):l(`Click two corners on the map, or use the sample bounds.`,`在地图上选取两个角点，或使用示例范围。`)),1),b.value?(m(),i(`label`,Zt,[a(`span`,null,P(l(`GeoJSON preview`,`GeoJSON 预览`)),1),a(`textarea`,{ref_key:`exportField`,ref:_,value:b.value,rows:`5`,readonly:``,spellcheck:`false`},null,8,Qt)])):p(``,!0),a(`p`,$t,P(v.value),1)])],64))}}),nn=`<script setup lang="ts">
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
`,rn=[`aria-label`],an=[`onClick`],on={class:`demo-controls`},sn={class:`demo-range`},cn=11,ln=17,un=u({__name:`ViewSync`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u=[{id:`park`,name:l(`Jardin du Luxembourg`,`卢森堡公园`),point:[48.8469,2.3372],walk:15,bike:6},{id:`museum`,name:l(`Musée d’Orsay`,`奥赛博物馆`),point:[48.86,2.3266],walk:22,bike:9},{id:`square`,name:l(`Place des Vosges`,`孚日广场`),point:[48.8556,2.3655],walk:28,bike:11}],d=[48.855,2.346],f=c([...d]),p=c(13),h=c(`walk`),g=e(()=>h.value===`walk`?l(`Walking`,`步行`):l(`Cycling`,`骑行`)),_={"Enter fullscreen":`Passer en plein écran`,"Exit fullscreen":`Quitter le plein écran`},v={minZoom:cn,maxZoom:ln,scrollWheelZoom:!1,translate:e=>s.translate?.(e)??_[e]},b={autoPan:!1},x={direction:`top`,offset:[0,-10]},S={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`};function C(e=d,t=13){f.value=[...e],p.value=t}return(e,r)=>(m(),i(n,null,[a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":l(`Choose a Paris landmark`,`选择巴黎地标`)},[a(`button`,{type:`button`,onClick:r[0]||=e=>C()},P(l(`City overview`,`城市概览`)),1),(m(),i(n,null,y(u,e=>a(`button`,{key:e.id,type:`button`,onClick:t=>C(e.point,15)},P(e.name),9,an)),64))],8,rn),o(t(q),{id:`view-sync-example`,center:f.value,"onUpdate:center":r[2]||=e=>f.value=e,zoom:p.value,"onUpdate:zoom":r[3]||=e=>p.value=e,options:v,style:{height:`350px`},role:`region`,"aria-label":l(`Interactive map of Paris landmarks`,`巴黎地标交互地图`)},{default:j(()=>[o(t(We)),o(t(J),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:S}),(m(),i(n,null,y(u,e=>o(t(W),{id:`view-sync-${e.id}`,key:e.id,position:e.point,options:{alt:e.name}},{default:j(()=>[o(t(Ve),{options:x},{default:j(()=>[O(P(e.name)+` · `+P(e[h.value])+` `+P(l(`min`,`分钟`)),1)]),_:2},1024),o(t(G),{options:b},{default:j(()=>[a(`strong`,null,P(e.name),1),a(`div`,null,P(g.value)+` · `+P(e[h.value])+` `+P(l(`min (simulated)`,`分钟（模拟）`)),1),a(`button`,{class:`demo-map-button`,type:`button`,onClick:r[1]||=e=>h.value=h.value===`walk`?`bike`:`walk`},P(h.value===`walk`?l(`Switch to cycling`,`切换到骑行`):l(`Switch to walking`,`切换到步行`)),1)]),_:2},1024)]),_:2},1032,[`id`,`position`,`options`])),64))]),_:1},8,[`center`,`zoom`,`aria-label`]),a(`div`,on,[a(`label`,sn,[a(`span`,null,[O(P(l(`Zoom`,`缩放级别`))+` `,1),a(`output`,null,P(p.value),1)]),N(a(`input`,{"onUpdate:modelValue":r[4]||=e=>p.value=e,type:`range`,min:cn,max:ln},null,512),[[M,p.value,void 0,{number:!0}]])]),a(`p`,null,P(l(`Center:`,`中心：`))+` `+P(f.value[0].toFixed(4))+`, `+P(f.value[1].toFixed(4)),1)])],64))}}),dn=`<script setup lang="ts">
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
`,fn={class:`demo-controls`},pn=[`aria-label`],mn=[`onClick`],hn={"aria-live":`polite`},Q=111320,gn=u({__name:`ProjectedHarbor`,props:{locale:{},translate:{}},setup(r){let s=r,l=(e,t)=>s.locale===`zh-CN`?t:e,u=[50.89,-1.4],d=Q*Math.cos(u[0]*Math.PI/180);class f extends Ie{static code=`LOCAL:HARBOR`;static resolutions=[8,4,2,1,.5];static transformation=new re(1,900,-1,550);static projection={bounds:new oe([-900,-550],[900,550]),project({lat:e,lng:t}){return new R((t-u[1])*d,(e-u[0])*Q)},unproject({x:e,y:t}){return new I(u[0]+t/Q,u[1]+e/d)}}}function p(e,t){let{lat:n,lng:r}=f.unproject(new R(e,t));return[n,r]}function h(e,t,n,r){return[p(e,t),p(n,r)]}let g=h(-900,-550,900,550),_=[...[-800,-600,-400,-200,0,200,400,600,800].map(e=>[p(e,-550),p(e,550)]),...[-400,-200,0,200,400].map(e=>[p(-900,e),p(900,e)])],v=[h(-570,-90,-340,400),h(-115,-310,115,400),h(340,-90,570,400)],b=[{name:l(`West pier`,`西码头`),position:p(-450,0)},{name:l(`Survey origin`,`测量原点`),position:p(0,0)},{name:l(`East pier`,`东码头`),position:p(450,0)}],x={translate:s.translate,crs:f,minZoom:1,maxZoom:4,zoomSnap:.5,zoomDelta:.5,scrollWheelZoom:!1,maxBounds:g},S=c([...u]),C=c(1),w=c([...u]),T=e(()=>f.project(new I(w.value))),E=e(()=>1/f.scale(C.value));function D(e,t=!1){w.value=e,t&&(S.value=[...e])}function O({latlng:e}){D([e.lat,e.lng])}return(e,r)=>(m(),i(n,null,[o(t(q),{id:`projected-harbor-example`,center:S.value,"onUpdate:center":r[0]||=e=>S.value=e,zoom:C.value,"onUpdate:zoom":r[1]||=e=>C.value=e,options:x,style:{height:`350px`,background:`#dcecf2`},role:`region`,"aria-label":l(`Fictional harbor on a local coordinate grid`,`使用本地坐标网格的虚构港口`),onClick:O},{default:j(()=>[o(t(H),{"lat-lng-bounds":t(g),options:{color:`#245269`,weight:2,fill:!1,interactive:!1}},null,8,[`lat-lng-bounds`]),(m(),i(n,null,y(v,(e,n)=>o(t(H),{key:n,"lat-lng-bounds":e,options:{color:`#455447`,fillColor:`#f2dfb2`,fillOpacity:.85,weight:2,interactive:!1}},null,8,[`lat-lng-bounds`])),64)),o(t(K),{latlngs:_,options:{color:`#245269`,weight:1,opacity:.45,dashArray:`4 4`,interactive:!1}}),o(t(W),{id:`harbor-survey-pin`,position:w.value,options:{title:l(`Survey point`,`测量点`),alt:l(`Survey point`,`测量点`)}},null,8,[`position`,`options`]),o(t(Ue),{options:{imperial:!1}})]),_:1},8,[`center`,`zoom`,`aria-label`]),a(`div`,fn,[a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":l(`Choose a harbor survey point`,`选择港口测量点`)},[(m(),i(n,null,y(b,e=>a(`button`,{key:e.name,type:`button`,onClick:t=>D(e.position,!0)},P(e.name),9,mn)),64))],8,pn),a(`output`,hn,P(l(`East ${Math.round(T.value.x)} m · North ${Math.round(T.value.y)} m · ${E.value.toFixed(2)} m/px`,`东向 ${Math.round(T.value.x)} 米 · 北向 ${Math.round(T.value.y)} 米 · ${E.value.toFixed(2)} 米/像素`)),1),a(`small`,null,P(l(`Click the map to measure from the survey origin, or zoom to change the resolution. Grid lines are 200 m apart; the harbor is fictional.`,`点击地图以测量相对于原点的坐标，或缩放以改变分辨率。网格线间距为 200 米；此港口为虚构。`)),1)])],64))}}),_n=`<script setup lang="ts">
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
`,vn={class:`demo-controls`},yn=[`aria-label`],bn=[`aria-pressed`,`onClick`],xn={"aria-live":`polite`},Sn={class:`demo-export`},Cn=[`value`],wn=15,Tn=11,En=5,$=256,Dn=u({__name:`WmsRequest`,props:{locale:{},translate:{}},setup(s){let l=s,u=(e,t)=>l.locale===`zh-CN`?t:e,d=[{label:u(`Send a style`,`发送样式参数`),value:`named`,param:`contours`},{label:u(`Clear with null`,`用 null 清除`),value:`null`,param:null},{label:u(`Clear with undefined`,`用 undefined 清除`),value:`undefined`,param:void 0}],f=c(`named`),p=r(),h=Object.assign(new R(wn,Tn),{z:En}),_=new R(h.x*$,h.y*$),v=_.add([$,$]),b=[V.pointToLatLng(_,h.z),V.pointToLatLng(v,h.z)],x={translate:l.translate,center:V.pointToLatLng(_.add([$/2,$/2]),h.z),zoom:h.z,zoomControl:!1,scrollWheelZoom:!1,doubleClickZoom:!1,boxZoom:!1,pinchZoom:!1,dragging:!1,keyboard:!1,attributionControl:!1},S=e(()=>({layers:`demo_elevation`,styles:d.find(e=>e.value===f.value)?.param,format:`image/png`,transparent:!0,bounds:[[-70,-170],[-65,-165]],noWrap:!0})),C=c(``),w=e(()=>C.value?new URL(C.value).searchParams.get(`styles`):null);function T({target:e}){e instanceof le&&(p.value=e)}return g([p,f],()=>{C.value=p.value?.getTileUrl(h)??``},{flush:`post`}),(e,r)=>(m(),i(n,null,[o(t(q),{id:`wms-preview-example`,options:x,style:{height:`300px`,background:`#e7eff1`},role:`region`,"aria-label":u(`Map preview of one Web Mercator tile footprint`,`Web 墨卡托瓦片范围预览`)},{default:j(()=>[o(t(H),{"lat-lng-bounds":b,options:{color:`#176447`,weight:2,dashArray:`6 4`,fillOpacity:.12,interactive:!1}}),o(t(xe),{"base-url":`https://example.invalid/wms`,options:S.value,onAdd:T},null,8,[`options`])]),_:1},8,[`aria-label`]),a(`div`,vn,[a(`div`,{class:`demo-buttons`,role:`group`,"aria-label":u(`Choose the WMS styles parameter`,`选择 WMS 的 styles 参数`)},[(m(),i(n,null,y(d,e=>a(`button`,{key:e.value,type:`button`,"aria-pressed":f.value===e.value,onClick:t=>f.value=e.value},P(e.label),9,bn)),64))],8,yn),a(`output`,xn,P(w.value?`styles=${w.value}`:u(`styles omitted`,`已省略 styles 参数`)),1),a(`label`,Sn,[O(P(u(`Generated GetMap URL`,`生成的 GetMap URL`))+` `,1),a(`textarea`,{rows:`3`,readonly:``,value:C.value,spellcheck:`false`},null,8,Cn)]),a(`small`,null,P(u(`The square marks tile ${En}/${wn}/${Tn}. Leaflet generates the URL and bounding box locally; no WMS server is contacted.`,`方框标记瓦片 ${En}/${wn}/${Tn}。Leaflet 在本地生成 URL 和边界框，不会访问 WMS 服务器。`)),1)])],64))}}),On=`<script setup lang="ts">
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
`,kn={id:`examples`,class:`examples-section shell`,"aria-labelledby":`examples-title`},An={class:`eyebrow section-index`},jn={class:`section-heading`},Mn={id:`examples-title`},Nn=[`aria-label`],Pn=[`aria-pressed`,`onClick`],Fn={"aria-hidden":`true`},In={id:`example-preview`,class:`example-preview`,"aria-labelledby":`example-name`},Ln={class:`example-intro`},Rn={id:`example-name`},zn=[`aria-label`],Bn={class:`example-live`},Vn={class:`code-card`},Hn={class:`code-header`},Un={key:0,class:`copy-error`},Wn={key:0,class:`example-asset`},Gn={key:1,class:`example-asset`},Kn={class:`sr-only`,role:`status`},qn={class:`vapor-callout`,"aria-labelledby":`vapor-callout-title`},Jn={class:`eyebrow`},Yn={id:`vapor-callout-title`},Xn=[`href`],Zn=u({__name:`ExampleGallery`,setup(r){let s=e(()=>[{id:`view-sync`,label:_(`Map view sync`,`地图视图同步`),title:_(`Explore Paris landmarks`,`探索巴黎地标`),description:_(`Jump to a landmark, sync the map view with Vue state, or try the new fullscreen control with a localized label. Switch travel modes in an open popup.`,`跳转到地标，将地图视图与 Vue 状态同步，或试用带本地化标签的全屏控件。在打开的弹窗里也能切换出行方式。`),components:[`LMap`,`LControlFullscreen`,`LPopup`,`LTooltip`],view:un,source:dn,file:`ViewSync.vue`},{id:`projected-harbor`,label:_(`Projected harbor`,`港口坐标网格`),title:_(`Survey a harbor on a meter grid`,`在米制坐标网格上测量港口`),description:_(`Pick a pier or click anywhere on the grid to read its local coordinates. Zoom to see how ProjectedCRS changes the resolution in meters per pixel.`,`选择码头或点击网格上的任意位置，读取本地坐标。缩放地图，查看 ProjectedCRS 如何改变每像素对应的米数。`),components:[`ProjectedCRS`,`LMap`,`LControlScale`],view:gn,source:_n,file:`ProjectedHarbor.vue`},{id:`wms-request`,label:_(`WMS request`,`WMS 请求预览`),title:_(`See which parameters a WMS server would receive`,`查看 WMS 服务器会收到哪些参数`),description:_(`Toggle the styles parameter and inspect the GetMap URL generated by Leaflet. Clearing the value with null or undefined removes it from the URL.`,`切换 styles 参数并查看 Leaflet 生成的 GetMap URL。将值设为 null 或 undefined，即可从 URL 中移除该参数。`),components:[`LTileLayerWMS`,`LRectangle`],view:Dn,source:On,file:`WmsRequest.vue`},{id:`zones`,label:_(`GeoJSON zones`,`GeoJSON 区域`),title:_(`Explore three London zones`,`探索伦敦的三个示例区域`),description:_(`Hover or select a zone to see feature styles, tooltips, and sample data from a GeoJSON collection.`,`悬停或选择一个区域，查看 GeoJSON 要素的样式、提示框和示例数据。`),components:[`LGeojson`,`LTileLayer`],view:Ze,source:Qe,file:`GeoJsonZones.vue`},{id:`delivery`,label:_(`Delivery radius`,`配送半径`),title:_(`Draw a shop’s delivery radius`,`绘制店铺的配送范围`),description:_(`Move a shop pin and adjust the radius to see a circle react to Vue state.`,`移动店铺标记并调整配送半径，观察圆形图层如何随 Vue 状态更新。`),components:[`LMarker`,`LCircle`],view:rt,source:it,file:`DeliveryRadius.vue`},{id:`history`,label:_(`Historical overlay`,`历史地图叠加`),title:_(`Compare two views of London`,`比较伦敦的两种地图视图`),description:_(`Blend a historical-style illustration with today’s basemap, or hide the overlay using a custom Leaflet control.`,`将仿历史插图叠加在现代底图上，也可以通过自定义 Leaflet 控件隐藏叠加层。`),components:[`LImageOverlay`,`LControl`],view:ct,source:lt,file:`HistoricalOverlay.vue`},{id:`coffee`,label:_(`Coffee map`,`咖啡馆地图`),title:_(`Find a café with the right amenities`,`按所需设施筛选咖啡馆`),description:_(`Filter a group of Seattle café pins by Wi-Fi and outdoor seating, then open a pin to see its amenities.`,`按无线网络和户外座位筛选西雅图咖啡馆，再打开标记查看设施详情。`),components:[`LLayerGroup`,`LMarker`,`LPopup`],view:gt,source:_t,file:`CoffeeMap.vue`},{id:`campus`,label:_(`Campus guide`,`校园导览`),title:_(`Explore a campus one layer at a time`,`按图层探索校园`),description:_(`Switch teaching, dining, and parking on independently with Leaflet’s layer control.`,`使用 Leaflet 图层控件分别显示或隐藏教学区、餐饮区和停车区。`),components:[`LControlLayers`,`LPolygon`],view:xt,source:St,file:`CampusGuide.vue`},{id:`trails`,label:_(`Trail comparison`,`步道对比`),title:_(`Compare a lakeside walk and a longer trail`,`对比湖畔散步路线和较长步道`),description:_(`Switch routes to compare their distances and explore labeled stops along each line.`,`切换路线以比较距离，并查看沿线带有标签的地点。`),components:[`LPolyline`,`LTooltip`,`LControlScale`],view:Ot,source:kt,file:`TrailComparison.vue`},{id:`bus`,label:_(`Bus playback`,`公交回放`),title:_(`Follow two buses along Market Street`,`跟踪市场街上的两辆公交车`),description:_(`Play or scrub the simulated timeline. Colored markers rotate along the route, and an open popup updates as the next stop changes.`,`播放或拖动模拟时间轴。彩色标记会随路线改变朝向，打开的弹窗也会更新下一站。`),components:[`LMarker`,`LPolyline`,`LPopup`],view:It,source:Lt,file:`BusPlayback.vue`},{id:`indoor`,label:_(`Indoor guide`,`室内导览`),title:_(`Navigate a museum without map tiles`,`不用地图瓦片也能浏览博物馆`),description:_(`Switch floors and select a room on an SVG plan using the building’s own coordinate system.`,`切换楼层，在使用建筑本地坐标的 SVG 平面图上选择房间。`),components:[`LSVGOverlay`,`LMarker`,`SimpleCRS`],view:Kt,source:qt,file:`IndoorGuide.vue`},{id:`bounds`,label:_(`Bounds export`,`范围导出`),title:_(`Draw a rectangle and export GeoJSON`,`绘制矩形并导出 GeoJSON`),description:_(`Choose two corners, adjust them with draggable pins, and copy the resulting polygon.`,`选取两个角点并拖动标记进行调整，然后复制生成的多边形。`),components:[`LRectangle`,`LMarker`],view:tn,source:nn,file:`BoundsExport.vue`}]),l=new URLSearchParams(location.search).get(`demo`),u=c(Math.max(0,s.value.findIndex(({id:e})=>e===l))),f=e(()=>s.value[u.value]),h=e(()=>f.value.source.replace(`'../../src'`,`'vueleaflet'`)),g=c(`idle`),v=e(()=>g.value===`copied`?_(`Vue source copied.`,`Vue 源码已复制。`):g.value===`failed`?_(`Clipboard unavailable. Select the source below to copy it manually.`,`剪贴板不可用，请选中下方源码后手动复制。`):``);function b(e){e!==u.value&&(u.value=e,g.value=`idle`)}async function x(){let e=f.value.id;try{if(await navigator.clipboard.writeText(h.value),f.value.id!==e)return;g.value=`copied`}catch{if(f.value.id!==e)return;g.value=`failed`}}return(e,r)=>(m(),i(`section`,kn,[a(`p`,An,`02 / `+P(t(_)(`EXAMPLES`,`示例`)),1),a(`div`,jn,[a(`h2`,Mn,P(t(_)(`Try it on the map.`,`动手试试地图`)),1),a(`p`,null,P(t(_)(`${s.value.length} interactive maps with copyable Vue source, built with Leaflet 2 beta.`,`体验 ${s.value.length} 个基于 Leaflet 2 beta 的交互地图，每个示例都提供可复制的 Vue 源码。`)),1)]),a(`div`,{class:`example-picker`,role:`group`,"aria-label":t(_)(`Choose a map example`,`选择地图示例`)},[(m(!0),i(n,null,y(s.value,(e,t)=>(m(),i(`button`,{key:e.id,type:`button`,"aria-pressed":u.value===t,"aria-controls":`example-preview`,onClick:e=>b(t)},[a(`span`,Fn,P(String(t+1).padStart(2,`0`)),1),O(` `+P(e.label),1)],8,Pn))),128))],8,Nn),a(`div`,In,[a(`div`,Ln,[a(`div`,null,[a(`h3`,Rn,P(f.value.title),1),a(`p`,null,P(f.value.description),1)]),a(`ul`,{class:`component-tags`,"aria-label":t(_)(`Example components`,`示例使用的组件`)},[(m(!0),i(n,null,y(f.value.components,e=>(m(),i(`li`,{key:e},P(e),1))),128))],8,zn)]),a(`div`,Bn,[(m(),d(E(f.value.view),{key:`${f.value.id}-${t(k)}`,locale:t(k),translate:t(k)===`zh-CN`?t(D):void 0},null,8,[`locale`,`translate`]))]),(m(),i(`details`,{key:f.value.id,class:`example-source`},[a(`summary`,null,[O(P(t(_)(`View Vue source`,`查看 Vue 源码`))+` `,1),a(`span`,null,P(f.value.file),1)]),a(`div`,Vn,[a(`div`,Hn,[a(`span`,null,P(f.value.file),1),a(`button`,{type:`button`,onClick:x},P(g.value===`copied`?t(_)(`Copied!`,`已复制`):t(_)(`Copy code`,`复制代码`)),1)]),o(Oe,{source:h.value,language:`vue`,label:t(_)(`${f.value.file} source code`,`${f.value.file} 源码`)},null,8,[`source`,`label`]),g.value===`failed`?(m(),i(`p`,Un,P(v.value),1)):p(``,!0)]),f.value.id===`history`&&t(k)===`en`?(m(),i(`p`,Wn,[...r[0]||=[O(` Also save `,-1),a(`a`,{href:`/london-sketch.svg`,download:``},`london-sketch.svg`,-1),O(` in your app’s `,-1),a(`code`,null,`public/`,-1),O(` directory. `,-1)]])):f.value.id===`history`?(m(),i(`p`,Gn,[...r[1]||=[O(` 请将 `,-1),a(`a`,{href:`/london-sketch.svg`,download:``},`london-sketch.svg`,-1),O(` 保存到应用的 `,-1),a(`code`,null,`public/`,-1),O(` 目录。 `,-1)]])):p(``,!0)])),a(`p`,Kn,P(v.value),1)]),a(`aside`,qn,[a(`div`,null,[a(`p`,Jn,P(t(_)(`EXPERIMENTAL / VUE 3.6 RC`,`实验性功能 / VUE 3.6 RC`)),1),a(`h3`,Yn,P(t(_)(`Vue Vapor compatibility`,`Vue Vapor 兼容性`)),1),a(`p`,null,P(t(_)(`Try regular vueleaflet components inside a Vapor app.`,`在 Vapor 应用中体验常规 vueleaflet 组件。`)),1)]),a(`a`,{class:`button secondary`,href:t(S)(`/vapor/`)},[O(P(t(_)(`Open Vapor demo`,`打开 Vapor 示例`))+` `,1),r[2]||=a(`span`,{"aria-hidden":`true`},`→`,-1)],8,Xn)])]))}}),Qn={class:`skip-link`,href:`#main`},$n={class:`site-header`},er={class:`shell header-inner`},tr=[`aria-label`],nr={href:`#components`},rr={href:`#examples`},ir={href:`#quickstart`},ar=[`href`],or={class:`header-actions`},sr={id:`main`},cr={id:`top`,class:`hero shell`,"aria-labelledby":`hero-title`},lr={class:`hero-copy`},ur={class:`eyebrow`},dr={key:0,id:`hero-title`},fr={key:1,id:`hero-title`},pr={class:`hero-description`},mr={class:`actions`},hr={class:`button primary`,href:`#quickstart`},gr=[`href`],_r={class:`install-line`},vr={key:2,class:`copy-error`},yr={class:`sr-only`,role:`status`},br={class:`map-card`,"aria-labelledby":`demo-caption`},xr={id:`demo-caption`,class:`map-header`},Sr={class:`map-viewport`},Cr={key:0,class:`tile-note`},wr={class:`map-toolbar`},Tr=[`aria-pressed`],Er={class:`map-coordinates`},Dr={id:`components`,class:`components-section`,"aria-labelledby":`components-title`},Or={class:`shell`},kr={class:`eyebrow section-index`},Ar={class:`section-heading`},jr={id:`components-title`},Mr=[`href`],Nr={class:`feature-grid`},Pr={class:`feature-top`},Fr={viewBox:`0 0 24 24`,width:`24`,height:`24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Ir={key:0,d:`m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5`},Lr={key:1,d:`M7 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 0h9a3 3 0 1 1 0 6H8a3 3 0 0 0 0 6h9m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z`},Rr={key:2,d:`M4 7h5m4 0h7M4 12h10m4 0h2M4 17h2m4 0h10M9 5v4m5 1v4m-8 1v4`},zr=[`aria-label`],Br={id:`quickstart`,class:`quickstart shell`,"aria-labelledby":`quickstart-title`},Vr={class:`eyebrow section-index`},Hr={key:0,id:`quickstart-title`},Ur={key:1,id:`quickstart-title`},Wr={key:2,class:`steps`},Gr={key:3,class:`steps`},Kr=[`href`],qr={class:`code-card`},Jr={class:`code-header`},Yr={key:0,class:`copy-error`},Xr={class:`site-footer`},Zr={class:`shell footer-inner`},Qr=[`aria-label`],$r=[`href`],ei=`https://github.com/brandonxiang/vueleaflet`,ti=`london-demo`,ni=13,ri=`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,ii=u({__name:`Layout`,setup(r){let s=[51.508,-.111],l=c([...s]),u=c(ni),f={scrollWheelZoom:!1,translate:D},h={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,maxZoom:19},g=[[51.5007,-.1246],[51.5011,-.1225],[51.502,-.1196],[51.5052,-.1166],[51.5073,-.1109],[51.508,-.1094],[51.5076,-.1055],[51.5083,-.1018],[51.5092,-.0986],[51.5109,-.0985],[51.5138,-.0984]],v=e(()=>[{id:`westminster`,name:_(`Westminster`,`威斯敏斯特`),point:g[0]},{id:`st-pauls`,name:_(`St Paul’s Cathedral`,`圣保罗大教堂`),point:g[g.length-1]}]),b=new ze({className:`demo-pin`,iconSize:[20,20],iconAnchor:[10,10],popupAnchor:[0,-10]}),x=c(!0),C=c(!1),w=e(()=>{let[e,t]=l.value,n=e<0?_(`S`,`南纬`):_(`N`,`北纬`),r=t<0?_(`W`,`西经`):_(`E`,`东经`);return`${Math.abs(e).toFixed(3)}° ${n} / ${Math.abs(t).toFixed(3)}° ${r}`});function T(e){e.target.once(`tileerror`,()=>{C.value=!0})}function E(){l.value=[...s],u.value=ni}let ee=e(()=>[{number:`01`,icon:`layers`,title:_(`Compose in Vue`,`用 Vue 组合地图`),description:_(`Nest tile layers, markers, and popups like any other Vue components. Pass options through props and listen to Leaflet events in your template.`,`像使用其他 Vue 组件一样嵌套瓦片图层、标记和弹窗。通过 props 传入配置，并在模板中监听 Leaflet 事件。`),components:[`LMap`,`LTileLayer`,`LMarker`]},{number:`02`,icon:`route`,title:_(`Draw on the map`,`在地图上绘制`),description:_(`Plot routes, draw boundaries, or render GeoJSON. Group related layers and update them as your application state changes.`,`绘制路线和边界，或渲染 GeoJSON。将相关图层分组，并随应用状态更新。`),components:[`LPolyline`,`LPolygon`,`LGeojson`]},{number:`03`,icon:`controls`,title:_(`Add your own controls`,`添加自定义控件`),description:_(`Add a scale or layer switcher, or put your own Vue content inside a Leaflet control using a slot.`,`添加比例尺或图层切换器，也可通过插槽把 Vue 内容放进 Leaflet 控件。`),components:[`LControl`,`LControlScale`,`LControlLayers`]}]),A=c(``),M=c(``),N=e(()=>A.value===`example`?_(`Copied!`,`已复制`):_(`Copy code`,`复制代码`)),F=e(()=>M.value?_(`Clipboard unavailable. Select the text to copy it manually.`,`剪贴板不可用，请选中文字后手动复制。`):A.value===`example`?_(`Example code copied.`,`示例代码已复制。`):A.value===`install`?_(`Install command copied.`,`安装命令已复制。`):``);async function ne(e,t){M.value=``;try{await navigator.clipboard.writeText(e),A.value=t}catch{A.value=``,M.value=t}}return(e,r)=>(m(),i(n,null,[a(`a`,Qn,P(t(_)(`Skip to content`,`跳到主要内容`)),1),a(`header`,$n,[a(`div`,er,[r[7]||=a(`a`,{class:`wordmark`,href:`#top`},[a(`img`,{src:`/mark.svg`,alt:``,width:`32`,height:`32`}),O(`vueleaflet`),a(`span`,null,`.`)],-1),a(`nav`,{"aria-label":t(_)(`Main navigation`,`主导航`)},[a(`a`,nr,P(t(_)(`Components`,`组件`)),1),a(`a`,rr,P(t(_)(`Examples`,`示例`)),1),a(`a`,ir,P(t(_)(`Quick start`,`快速开始`)),1),a(`a`,{href:t(S)(`/docs/`)},P(t(_)(`Docs`,`文档`)),9,ar),a(`a`,{class:`github-nav-link`,href:ei},[...r[5]||=[O(`GitHub `,-1),a(`span`,{"aria-hidden":`true`},`↗`,-1)]])],8,tr),a(`div`,or,[o(te),a(`a`,{class:`github-link header-github`,href:ei},[...r[6]||=[O(`GitHub `,-1),a(`span`,{"aria-hidden":`true`},`↗`,-1)]])])])]),a(`main`,sr,[a(`section`,cr,[a(`div`,lr,[a(`p`,ur,[r[8]||=a(`span`,{class:`status-dot`},null,-1),O(` `+P(t(_)(`VUE 3 COMPONENTS FOR LEAFLET`,`面向 Leaflet 的 Vue 3 组件`)),1)]),t(k)===`en`?(m(),i(`h1`,dr,[...r[9]||=[O(` Build maps`,-1),a(`br`,null,null,-1),O(`the `,-1),a(`em`,null,`Vue`,-1),O(` way. `,-1)]])):(m(),i(`h1`,fr,[...r[10]||=[O(`用 `,-1),a(`em`,null,`Vue`,-1),a(`br`,null,null,-1),O(`构建地图。`,-1)]])),a(`p`,pr,P(t(_)(`Make interactive maps with Vue components. Compose layers, markers, and controls in your template, with Leaflet doing the work underneath.`,`用 Vue 组件构建交互式地图。在模板中组合图层、标记和控件，底层地图交互由 Leaflet 处理。`)),1),a(`div`,mr,[a(`a`,hr,[O(P(t(_)(`Get started`,`开始使用`))+` `,1),r[11]||=a(`span`,{"aria-hidden":`true`},`↘`,-1)]),a(`a`,{class:`button secondary`,href:t(S)(`/docs/#api`)},[O(P(t(_)(`Component docs`,`组件文档`))+` `,1),r[12]||=a(`span`,{"aria-hidden":`true`},`↗`,-1)],8,gr)]),a(`div`,_r,[r[13]||=a(`span`,{"aria-hidden":`true`},`$`,-1),a(`code`,null,P(t(De)),1),a(`button`,{type:`button`,onClick:r[0]||=e=>ne(t(`npm install vueleaflet@3.0.3 vue@3 leaflet@1`),`install`)},P(A.value===`install`?t(_)(`Copied!`,`已复制`):t(_)(`Copy`,`复制`)),1)]),M.value===`install`?(m(),i(`p`,vr,P(F.value),1)):p(``,!0),a(`p`,yr,P(F.value),1)]),a(`figure`,br,[a(`figcaption`,xr,[a(`span`,null,[r[14]||=a(`span`,{class:`status-dot`},null,-1),O(` `+P(t(_)(`LIVE DEMO`,`在线演示`)),1)]),a(`span`,null,P(t(_)(`LONDON, UK`,`英国伦敦`)),1)]),a(`div`,Sr,[(m(),d(t(q),{id:ti,key:t(k),center:l.value,"onUpdate:center":r[1]||=e=>l.value=e,zoom:u.value,"onUpdate:zoom":r[2]||=e=>u.value=e,options:f,class:`live-map`,role:`region`,"aria-label":t(_)(`Interactive London map`,`伦敦交互式地图`)},{default:j(()=>[o(t(J),{"url-template":ri,options:h,onAdd:T}),x.value?(m(),d(t(K),{key:0,latlngs:g,options:{color:`#176447`,weight:5,dashArray:`8 9`}})):p(``,!0),(m(!0),i(n,null,y(v.value,e=>(m(),d(t(W),{id:e.id,key:e.id,position:e.point,options:{icon:t(b),title:e.name}},{default:j(()=>[o(t(G),{options:{content:e.name}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1},8,[`center`,`zoom`,`aria-label`])),C.value?(m(),i(`p`,Cr,P(t(_)(`Some map tiles are unavailable. The route and markers still work.`,`部分地图瓦片不可用，路线和标记仍可使用。`)),1)):p(``,!0)]),a(`div`,wr,[a(`button`,{type:`button`,class:`route-toggle`,"aria-pressed":x.value,onClick:r[3]||=e=>x.value=!x.value},[r[15]||=a(`span`,{"aria-hidden":`true`},null,-1),O(` `+P(t(_)(`Walking route`,`步行路线`)),1)],8,Tr),a(`button`,{type:`button`,class:`reset-map`,onClick:E},[O(P(t(_)(`Reset view`,`重置视图`))+` `,1),r[16]||=a(`span`,{"aria-hidden":`true`},`↺`,-1)])]),a(`p`,Er,[r[17]||=a(`span`,{"aria-hidden":`true`},`⌖`,-1),O(` `+P(w.value),1)])])]),a(`section`,Dr,[a(`div`,Or,[a(`p`,kr,`01 / `+P(t(_)(`COMPONENTS`,`组件`)),1),a(`div`,Ar,[a(`h2`,jr,P(t(_)(`The pieces of your map.`,`组成地图的组件`)),1),a(`a`,{class:`text-link`,href:t(S)(`/docs/#api`)},[O(P(t(_)(`Full component reference`,`完整组件参考`))+` `,1),r[18]||=a(`span`,{"aria-hidden":`true`},`↗`,-1)],8,Mr)]),a(`div`,Nr,[(m(!0),i(n,null,y(ee.value,e=>(m(),i(`article`,{key:e.number,class:`feature-card`},[a(`div`,Pr,[(m(),i(`svg`,Fr,[e.icon===`layers`?(m(),i(`path`,Ir)):e.icon===`route`?(m(),i(`path`,Lr)):(m(),i(`path`,Rr))])),a(`span`,null,P(e.number),1)]),a(`h3`,null,P(e.title),1),a(`p`,null,P(e.description),1),a(`ul`,{class:`component-tags`,"aria-label":t(_)(`Example components`,`示例使用的组件`)},[(m(!0),i(n,null,y(e.components,e=>(m(),i(`li`,{key:e},P(e),1))),128))],8,zr)]))),128))])])]),o(Zn),a(`section`,Br,[a(`div`,null,[a(`p`,Vr,` 03 / `+P(t(_)(`QUICK START`,`快速开始`)),1),t(k)===`en`?(m(),i(`h2`,Hr,[...r[19]||=[O(` Put your first`,-1),a(`br`,null,null,-1),O(`pin on the map. `,-1)]])):(m(),i(`h2`,Ur,`添加第一个地图标记`)),t(k)===`en`?(m(),i(`ol`,Wr,[...r[20]||=[a(`li`,null,[O(` Install `),a(`code`,null,`vueleaflet`),O(`, `),a(`code`,null,`vue`),O(`, and `),a(`code`,null,`leaflet`),O(`. `)],-1),a(`li`,null,[O(` Import Leaflet’s stylesheet and give `),a(`code`,null,`LMap`),O(` a height. `)],-1),a(`li`,null,`Add a tile layer and a marker inside the map.`,-1)]])):(m(),i(`ol`,Gr,[...r[21]||=[a(`li`,null,[O(` 安装 `),a(`code`,null,`vueleaflet`),O(`、`),a(`code`,null,`vue`),O(` 和 `),a(`code`,null,`leaflet`),O(`。 `)],-1),a(`li`,null,[O(`导入 Leaflet 样式表，并为 `),a(`code`,null,`LMap`),O(` 设置高度。`)],-1),a(`li`,null,`在地图中添加瓦片图层和标记。`,-1)]])),a(`a`,{class:`text-link`,href:t(S)(`/docs/#quick-start`)},[O(P(t(_)(`Read the full guide`,`阅读完整指南`))+` `,1),r[22]||=a(`span`,{"aria-hidden":`true`},`↗`,-1)],8,Kr)]),a(`div`,qr,[a(`div`,Jr,[r[23]||=a(`span`,null,`App.vue`,-1),a(`button`,{type:`button`,onClick:r[4]||=e=>ne(t(`<script setup>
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
</template>`),`example`)},P(N.value),1)]),o(Oe,{source:t(ke),language:`vue`,label:t(_)(`Vue map example`,`Vue 地图示例代码`)},null,8,[`source`,`label`]),M.value===`example`?(m(),i(`p`,Yr,P(F.value),1)):p(``,!0)])])]),a(`footer`,Xr,[a(`div`,Zr,[r[26]||=a(`a`,{class:`wordmark`,href:`#top`},[a(`img`,{src:`/mark.svg`,alt:``,width:`26`,height:`26`}),O(`vueleaflet`),a(`span`,null,`.`)],-1),a(`p`,null,P(t(_)(`Open source under the MIT license.`,`基于 MIT 许可证开源。`)),1),a(`nav`,{"aria-label":t(_)(`Project links`,`项目链接`)},[a(`a`,{href:t(S)(`/changelog/`)},P(t(_)(`Changelog`,`更新日志`)),9,$r),a(`a`,{href:ei},`GitHub ↗`),r[24]||=a(`a`,{href:`https://www.npmjs.com/package/vueleaflet`},`npm ↗`,-1),r[25]||=a(`a`,{href:`https://leafletjs.com/`},`Leaflet ↗`,-1)],8,Qr)])])],64))}});T(`home`),ee(ii).mount(`#app`);