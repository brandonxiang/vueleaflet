import{$ as e,A as t,An as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Gn as d,Gt as f,I as p,Jn as m,Kn as h,L as g,M as _,Mn as v,Mt as y,N as b,O as x,Ot as S,P as C,R as w,S as T,St as E,T as ee,Tn as te,_ as ne,a as D,at as O,b as k,bn as A,c as re,d as ie,et as j,f as M,g as ae,h as oe,hn as se,i as ce,j as N,jn as le,k as P,l as F,m as I,mr as L,n as ue,o as R,p as z,q as de,qn as B,qr as V,qt as fe,r as pe,s as me,sr as H,st as he,t as ge,u as U,ur as W,v as _e,w as ve,wt as G,x as ye,xt as K,y as be,yn as q,yt as J,z as xe}from"./src-B5pB7f7A.js";var Se={position:`topleft`,enterText:`<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 5V1h4m4 0h4v4m0 4v4H9m-4 0H1V9"/></svg>`,enterTitle:`Enter fullscreen`,exitText:`<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 1v4H1m8-4v4h4m0 4H9v4m-4 0V9H1"/></svg>`,exitTitle:`Exit fullscreen`,container:void 0,pseudo:!1},Ce=class extends w{static defaultOptions=Se;onAdd(e){let t=p(`div`,`leaflet-control-fullscreen leaflet-bar`),n=this._link=p(`a`,``,t);return n.href=`#`,n.setAttribute(`role`,`button`),u(n),this._target=this.options.container??e.getContainer(),this._fullscreen=!1,this._update(),P(n),_(n,`click`,e=>{C(e),this.toggle()}),_(document,`fullscreenchange`,this._onFullscreenChange,this),t}onRemove(e){this.setFullscreen(!1),this._setPseudo(!1),N(document,`fullscreenchange`,this._onFullscreenChange,this)}isFullscreen(){return this._fullscreen}toggle(){return this.setFullscreen(!this._fullscreen)}setFullscreen(e){return e===this._fullscreen||(e?this.options.pseudo||!document.fullscreenEnabled?this._setPseudo(!0):this._target.requestFullscreen().catch(()=>this._setPseudo(!0)):this._pseudo?this._setPseudo(!1):document.fullscreenElement===this._target?document.exitFullscreen():this._setFullscreen(!1)),this}_setPseudo(e){this._pseudo=e,this._target.classList.toggle(`leaflet-pseudo-fullscreen`,e),(e?_:N)(document,`keydown`,this._onKeyDown,this),this._setFullscreen(e)}_onKeyDown(e){e.key===`Escape`&&!e.defaultPrevented&&this._setPseudo(!1)}_onFullscreenChange(){this._setFullscreen(document.fullscreenElement===this._target)}_setFullscreen(e){e!==this._fullscreen&&(this._fullscreen=e,this._update(),this._map.fire(e?`enterfullscreen`:`exitfullscreen`))}_update(){let e=this._link,{options:t}=this,n=this._map.translate(this._fullscreen?t.exitTitle:t.enterTitle);e.innerHTML=this._fullscreen?t.exitText:t.enterText,e.title=n,e.setAttribute(`aria-label`,n),this._map.getContainer().classList.toggle(`leaflet-fullscreen-on`,this._fullscreen)}},we={collapsed:!0,collapseDelay:0,position:`topright`,title:`Layers`,autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction(e,t,n,r){return n<r?-1:+(r<n)}},Te=class extends w{static initHooks=!0;static defaultOptions=we;constructor(e,t,n){super(n),this._layerControlInputs=new Map,this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,this._needsUpdate=!1;for(let[t,n]of Object.entries(e??{}))this._addLayer(n,t);for(let[e,n]of Object.entries(t??{}))this._addLayer(n,e,!0);this.callInitHooks()}onAdd(e){this._initLayout(),this._update(),this._map=e,e.on(`zoomend`,this._checkDisabledLayers,this);for(let e of this._layers)e.layer.on(`add remove`,this._onLayerChange,this);return this.options.collapsed||e.on(`resize`,this._expandIfNotCollapsed,this),this._container}addTo(e){return super.addTo(e),this._expandIfNotCollapsed()}onRemove(e){e.off(`zoomend`,this._checkDisabledLayers,this);for(let e of this._layers)e.layer.off(`add remove`,this._onLayerChange,this);e.off(`resize`,this._expandIfNotCollapsed,this),e.off(`click`,this.collapse,this)}addBaseLayer(e,t){return this._addLayer(e,t),this._map?this._update():this}addOverlay(e,t){return this._addLayer(e,t,!0),this._map?this._update():this}removeLayer(e){return e.off(`add remove`,this._onLayerChange,this),this._layers=this._layers.filter(t=>t.layer!==e),this._map?this._update():this}expand(){clearTimeout(this._collapseDelayTimeout),this._container.classList.add(`leaflet-control-layers-expanded`),this._needsUpdate&&this._update(),this._section.style.height=``;let e=this._map.getSize().y-(this._container.offsetTop+50);return e<this._section.clientHeight?(this._section.classList.add(`leaflet-control-layers-scrollbar`),this._section.style.height=`${e}px`):this._section.classList.remove(`leaflet-control-layers-scrollbar`),this._checkDisabledLayers(),this}collapse(){return clearTimeout(this._collapseDelayTimeout),this.options.collapseDelay>0?this._collapseDelayTimeout=setTimeout(()=>{this._container.classList.remove(`leaflet-control-layers-expanded`)},this.options.collapseDelay):this._container.classList.remove(`leaflet-control-layers-expanded`),this}_initLayout(){let e=`leaflet-control-layers`,n=this._container=p(`div`,e),r=this.options.collapsed;P(n),t(n);let i=p(`fieldset`,`${e}-list`);this._section=i;let a=this._layersLink=p(`a`,`${e}-toggle`,n);a.href=`#`,a.title=this._map.translate(this.options.title),a.setAttribute(`role`,`button`),u(a),i.setAttribute(`aria-label`,a.title),i.tabIndex=-1,_(a,`click`,e=>{e.preventDefault();let t=document.activeElement===a;this._expandSafely(),t&&i.focus()}),r?(this._map.on(`click`,this.collapse,this),_(n,{pointerenter:this._expandSafely,pointerleave(e){e.pointerType!==`touch`&&this.collapse()}},this),_(i,`keydown`,t=>{t.key===`Escape`&&(clearTimeout(this._collapseDelayTimeout),n.classList.remove(`${e}-expanded`),a.focus(),t.preventDefault())})):this.expand(),this._baseLayersList=p(`div`,`${e}-base`,i),this._separator=p(`div`,`${e}-separator`,i),this._overlaysList=p(`div`,`${e}-overlays`,i),n.append(i)}_addLayer(e,t,n){this._map&&e.on(`add remove`,this._onLayerChange,this),this._layers.push({layer:e,name:t,overlay:n}),this.options.sortLayers&&this._layers.sort(((e,t)=>this.options.sortFunction(e.layer,t.layer,e.name,t.name))),this.options.autoZIndex&&e.setZIndex&&(this._lastZIndex++,e.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()}_update(){if(!this._container)return this;if(!this._container.classList.contains(`leaflet-control-layers-expanded`))return this._needsUpdate=!0,this;this._needsUpdate=!1,this._baseLayersList.replaceChildren(),this._overlaysList.replaceChildren(),this._layerControlInputs.clear();let e,t,n=0;for(let r of this._layers)this._addItem(r),t||=r.overlay,e||=!r.overlay,n+=+!r.overlay;return this.options.hideSingleBase&&(e&&=n>1,this._baseLayersList.style.display=e?``:`none`),this._separator.style.display=t&&e?``:`none`,this._checkDisabledLayers(),this}_onLayerChange(e){this._handlingClick||this._update();let t=this._layers.find(t=>t.layer===e.target),n=t.overlay?e.type===`add`?`overlayadd`:`overlayremove`:e.type===`add`?`baselayerchange`:null;n&&this._map.fire(n,t)}_addItem(e){let t=document.createElement(`label`),n=this._map.hasLayer(e.layer),r=document.createElement(`input`);r.type=e.overlay?`checkbox`:`radio`,r.className=`leaflet-control-layers-selector`,r.defaultChecked=n,e.overlay||(r.name=`leaflet-base-layers_${xe(this)}`),this._layerControlInputs.set(r,e.layer),_(r,`click`,this._onInputClick,this);let i=document.createElement(`span`);i.innerHTML=` ${e.name}`;let a=document.createElement(`span`);return t.append(a),a.append(r,i),(e.overlay?this._overlaysList:this._baseLayersList).append(t),t}_onInputClick(){if(this._preventClick)return;let e=new Map;for(let[t,n]of this._layerControlInputs)e.set(n,e.get(n)||t.checked);let t=[],n=[];for(let[r,i]of e)i!==this._map.hasLayer(r)&&(i?t:n).push(r);this._handlingClick=!0;for(let e of n)this._map.removeLayer(e);for(let e of t)this._map.addLayer(e);this._handlingClick=!1;for(let[t,n]of e)if(n!==this._map.hasLayer(t)){this._update();break}}_checkDisabledLayers(){let e=this._map.getZoom();for(let[t,n]of this._layerControlInputs){let r=n.options;t.disabled=r.minZoom!==void 0&&e<r.minZoom||r.maxZoom!==void 0&&e>r.maxZoom}}_expandIfNotCollapsed(){return this._map&&!this.options.collapsed&&this.expand(),this}_expandSafely(){let e=this._section;this._preventClick=!0,_(e,`click`,b),this.expand(),setTimeout(()=>{N(e,`click`,b),this._preventClick=!1})}},Ee={position:`bottomleft`,maxWidth:100,metric:!0,imperial:!0,updateWhenIdle:!1},De=class extends w{static defaultOptions=Ee;onAdd(e){let t=`leaflet-control-scale`,n=p(`div`,t),r=this.options;return this._addScales(r,`${t}-line`,n),e.whenReady(this._update,this),n}getEvents(){return{[this.options.updateWhenIdle?`moveend`:`move`]:this._update}}_addScales(e,t,n){e.metric&&(this._mScale=p(`div`,t,n)),e.imperial&&(this._iScale=p(`div`,t,n))}_update(){let e=this._map,t=e.getSize().y/2,n=e.distance(e.containerPointToLatLng([0,t]),e.containerPointToLatLng([this.options.maxWidth,t]));this._updateScales(n)}_updateScales(e){this.options.metric&&e&&this._updateMetric(e),this.options.imperial&&e&&this._updateImperial(e)}_updateMetric(e){let t=this._getRoundNum(e),n=t<1e3?`${t} m`:`${t/1e3} km`;this._updateScale(this._mScale,n,t/e)}_updateImperial(e){let t=e*3.2808399,n=t>5280,r=n?t/5280:t,i=this._getRoundNum(r);this._updateScale(this._iScale,`${i} ${n?`mi`:`ft`}`,i/r)}_updateScale(e,t,n){e.style.width=`${Math.round(this.options.maxWidth*n)}px`,e.textContent=t}_getRoundNum(e){let t=e<1?Math.floor(Math.log10(e)):`${Math.floor(e)}`.length-1,n=e/10**t;return n=n>=10?10:n>=5?5:n>=3?3:n>=2?2:1,t<0?n/10**-t:n*10**t}},Oe=class extends i{static wrapLng=void 0;static transformation=new o(1,0,-1,0);static resolutions=[];static scale(e){let t=this.resolutions,n=Math.min(Math.max(Math.floor(e),0),t.length-2);return(t[n]/t[n+1])**(e-n)/t[n]}static zoom(e){let t=this.resolutions,n=0;for(;n<t.length-2&&t[n+1]*e>=1;)n++;return n+Math.log(t[n]*e)/Math.log(t[n]/t[n+1])}},ke=class extends ve{static projection=ee;static transformation=new o(1,0,-1,0);static scale(e){return 2**e}static zoom(e){return Math.log(e)/Math.LN2}static distance(e,t){let n=t.lng-e.lng,r=t.lat-e.lat;return Math.sqrt(n*n+r*r)}static infinite=!0},Ae={iconSize:[12,12],html:!1,bgPos:null,className:`leaflet-div-icon`},je=class extends be{static defaultOptions=Ae;createIcon(e){let t=e instanceof HTMLDivElement?e:document.createElement(`div`),n=this.options;n.html instanceof Element?t.replaceChildren(n.html):t.innerHTML=n.html===!1?``:n.html;let r=n.bgPos&&new g(n.bgPos);return t.style.backgroundPosition=r?`${-r.x}px ${-r.y}px`:``,this._setIconStyles(t,`icon`),t}createShadow(){return null}},Me=y({__name:`LLayerGroup`,props:{options:{type:Object,required:!1}},setup(e){let t=e,n=fe(I,null),r=oe(n),i=W(null);return te(I,r),se(()=>{let e=new k(void 0,t.options);i.value=e,r.setTarget(e),n?.addLayer(e)}),q(()=>{i.value&&n?.removeLayer(i.value),r.clearTarget()}),(e,t)=>le(e.$slots,`default`)}}),Ne=y({__name:`LTooltip`,props:{latlng:[Array,Object],options:Object},setup(e,{slots:t}){let n=e,r=ie(n,()=>new ye(n.options),(e,t)=>(e.bindTooltip(t),()=>{t.remove(),e.getTooltip()===t&&e.unbindTooltip()}));return(e,n)=>L(r)&&t.default?(A(),E(he,{key:0,to:L(r)},[le(e.$slots,`default`)],8,[`to`])):a(``,!0)}}),Y=e=>{let t=fe(I,null),n=W(null);return se(()=>{let r=e();n.value=r,t?.addControl?.(r)}),q(()=>{n.value&&t?.removeControl?.(n.value)}),n},Pe=y({__name:`LControlLayers`,props:{baseLayers:{type:Object,required:!1},overlays:{type:Object,required:!1},options:{type:Object,required:!1}},setup(e){let t=e;return Y(()=>new Te(t.baseLayers,t.overlays,t.options)),(e,t)=>null}}),Fe=y({__name:`LControlScale`,props:{options:{type:Object,required:!1}},setup(e){let t=e;return Y(()=>new De(t.options)),(e,t)=>null}}),Ie=y({__name:`LControlFullscreen`,props:{options:Object},setup(e){let t=e;return Y(()=>new Ce(t.options)),(e,t)=>null}}),Le=y({__name:`LControl`,props:{position:{type:String,required:!1,default:`topright`}},setup(e){let n=e,r=d(),i=W(null);return Y(()=>new class extends w{onAdd(){let e=p(`div`,`vueleaflet-control`);return i.value=e,P(e),t(e),r.default&&de(f(`div`,void 0,r.default()),e),e}onRemove(){i.value&&=(de(null,i.value),null)}}({position:n.position})),q(()=>{i.value&&de(null,i.value)}),(e,t)=>null}}),Re={class:`demo-controls`},ze={class:`demo-buttons`,role:`group`,"aria-label":`Select a zone`},Be=[`aria-pressed`,`onClick`],Ve={"aria-live":`polite`},He=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Ue=y({__name:`GeoJsonZones`,setup(e){let t=[{id:`west-end`,name:`West End`,sites:12,color:`#126a57`},{id:`south-bank`,name:`South Bank`,sites:8,color:`#a54418`},{id:`city`,name:`City of London`,sites:16,color:`#5144a0`}],r=[[[-.155,51.505],[-.126,51.508],[-.123,51.52],[-.149,51.523],[-.155,51.505]],[[-.127,51.497],[-.097,51.499],[-.099,51.507],[-.109,51.507],[-.126,51.502],[-.127,51.497]],[[-.111,51.511],[-.083,51.507],[-.074,51.518],[-.1,51.524],[-.111,51.511]]],i={type:`FeatureCollection`,features:t.map((e,t)=>({type:`Feature`,id:e.id,properties:e,geometry:{type:`Polygon`,coordinates:[r[t]]}}))},a={center:[51.5105,-.116],zoom:12,scrollWheelZoom:!1},o=H(t[0]),c=new Map;function l(e){c.get(o.value.id)?.setStyle({fillOpacity:.22,weight:2}),o.value=e,c.get(e.id)?.setStyle({fillOpacity:.49,weight:3})}let u={style:e=>({color:e?.properties.color,fillOpacity:e?.id===o.value.id?.49:.22,weight:e?.id===o.value.id?3:2}),onEachFeature(e,t){let n=e.properties,r=t;c.set(n.id,r),r.bindTooltip(n.name,{sticky:!0}),r.on(`pointerover`,()=>r.setStyle({fillOpacity:.6})),r.on(`pointerout`,()=>r.setStyle({fillOpacity:o.value.id===n.id?.49:.22})),r.on(`click`,()=>l(n))}};return(e,r)=>(A(),G(O,null,[S(L(z),{id:`geojson-example`,options:a,style:{height:`350px`},role:`region`,"aria-label":`London GeoJSON planning zones`},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:He}},null,8,[`options`]),S(L(ce),{geojson:i,options:u})]),_:1}),K(`div`,Re,[K(`div`,ze,[(A(),G(O,null,n(t,e=>K(`button`,{key:e.id,type:`button`,"aria-pressed":o.value.id===e.id,onClick:t=>l(e)},V(e.name),9,Be)),64))]),K(`p`,Ve,[K(`strong`,null,V(o.value.name),1),s(` · `+V(o.value.sites)+` sample sites `,1)]),r[0]||=K(`small`,null,`Illustrative planning zones, not official boundaries.`,-1)])],64))}}),We=`<script setup lang="ts">
import type { GeoJSONOptions, MapOptions, Path } from 'leaflet';
import type { FeatureCollection, Polygon } from 'geojson';
import { ref } from 'vue';
import { LGeojson, LMap, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const areas = [
  { id: 'west-end', name: 'West End', sites: 12, color: '#126a57' },
  { id: 'south-bank', name: 'South Bank', sites: 8, color: '#a54418' },
  { id: 'city', name: 'City of London', sites: 16, color: '#5144a0' },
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
    aria-label="London GeoJSON planning zones"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LGeojson :geojson="geojson" :options="options" />
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons" role="group" aria-label="Select a zone">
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
      <strong>{{ selected.name }}</strong> · {{ selected.sites }} sample sites
    </p>
    <small>Illustrative planning zones, not official boundaries.</small>
  </div>
</template>
`,Ge={class:`demo-controls`},Ke={class:`demo-range`,for:`delivery-radius`},qe=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Je=y({__name:`DeliveryRadius`,setup(e){let t=[51.506,-.111],n={center:t,zoom:13,scrollWheelZoom:!1},r=H(t),i=H(850),a=J(()=>({radius:i.value,color:`#19644b`,weight:3,fillOpacity:.23,interactive:!1})),o={draggable:!0,title:`Drag the shop pin`,alt:`Shop location`};function c(e){let{lat:t,lng:n}=e.target.getLatLng();r.value=[t,n]}function l(e){`latlng`in e&&(r.value=[e.latlng.lat,e.latlng.lng])}function u(){r.value=t,i.value=850}return(e,t)=>(A(),G(O,null,[S(L(z),{id:`delivery-example`,options:n,style:{height:`350px`},role:`region`,"aria-label":`Shop delivery radius map`,onClick:l},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:qe}},null,8,[`options`]),S(L(re),{latlng:r.value,options:a.value},null,8,[`latlng`,`options`]),S(L(M),{id:`delivery-shop`,position:r.value,options:o,onDragend:c},null,8,[`position`])]),_:1}),K(`div`,Ge,[K(`label`,Ke,[K(`span`,null,[t[1]||=s(`Delivery radius `,-1),K(`output`,null,V(i.value)+` m`,1)]),m(K(`input`,{id:`delivery-radius`,"onUpdate:modelValue":t[0]||=e=>i.value=e,type:`range`,min:`200`,max:`1800`,step:`50`},null,512),[[j,i.value,void 0,{number:!0}]])]),K(`div`,{class:`demo-buttons`},[K(`button`,{type:`button`,onClick:u},`Reset shop and radius`)]),t[2]||=K(`small`,null,`Drag the pin or click the map to move the shop. The circle shows straight-line distance, not driving distance.`,-1)])],64))}}),Ye=`<script setup lang="ts">
import type {
  LeafletPointerEvent,
  MapOptions,
  Marker,
  LatLngTuple,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LCircle, LMap, LMarker, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const initial: LatLngTuple = [51.506, -0.111];
const mapOptions: MapOptions = {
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
  title: 'Drag the shop pin',
  alt: 'Shop location',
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
    aria-label="Shop delivery radius map"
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
      <span>Delivery radius <output>{{ radius }} m</output></span>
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
      <button type="button" @click="reset">Reset shop and radius</button>
    </div>
    <small
      >Drag the pin or click the map to move the shop. The circle shows
      straight-line distance, not driving distance.</small
    >
  </div>
</template>
`,Xe={class:`demo-controls`},Ze={class:`demo-range`,for:`history-opacity`},Qe=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,$e=y({__name:`HistoricalOverlay`,setup(e){let t={center:[51.5085,-.111],zoom:13,scrollWheelZoom:!1},n=[[51.497,-.134],[51.52,-.088]],r=H(65),i={opacity:r.value/100,alt:`Illustrative historical-style London map`},a=W();function o(e){a.value=e.target,a.value.setOpacity(r.value/100)}return h(r,e=>a.value?.setOpacity(e/100)),(e,c)=>(A(),G(O,null,[S(L(z),{id:`history-example`,options:t,style:{height:`350px`},role:`region`,"aria-label":`Illustrated historical map over modern London`},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Qe}},null,8,[`options`]),S(L(pe),{url:`/london-sketch.svg`,bounds:n,options:i,onAdd:o,onRemove:c[0]||=e=>a.value=void 0}),S(L(Le),{position:`topright`},{default:B(()=>[K(`button`,{type:`button`,class:`demo-map-button`,onClick:c[1]||=e=>r.value=0},` Modern map only `)]),_:1})]),_:1}),K(`div`,Xe,[K(`label`,Ze,[K(`span`,null,[c[3]||=s(`Overlay opacity `,-1),K(`output`,null,V(r.value)+`%`,1)]),m(K(`input`,{id:`history-opacity`,"onUpdate:modelValue":c[2]||=e=>r.value=e,type:`range`,min:`0`,max:`100`,step:`5`},null,512),[[j,r.value,void 0,{number:!0}]])]),c[4]||=K(`small`,null,`The overlay is a schematic drawing made for this demo, not an archival map.`,-1)])],64))}}),et=`<script setup lang="ts">
import type {
  ImageOverlay,
  LatLngBoundsExpression,
  LeafletEvent,
  MapOptions,
} from 'leaflet';
import { ref, shallowRef, watch } from 'vue';
import { LControl, LImageOverlay, LMap, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const mapOptions: MapOptions = {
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
  alt: 'Illustrative historical-style London map',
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
    aria-label="Illustrated historical map over modern London"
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
        Modern map only
      </button>
    </LControl>
  </LMap>
  <div class="demo-controls">
    <label class="demo-range" for="history-opacity">
      <span>Overlay opacity <output>{{ opacity }}%</output></span>
      <input
        id="history-opacity"
        v-model.number="opacity"
        type="range"
        min="0"
        max="100"
        step="5"
      />
    </label>
    <small
      >The overlay is a schematic drawing made for this demo, not an archival
      map.</small
    >
  </div>
</template>
`,tt={class:`demo-controls`},nt={class:`demo-filters`},rt=[`value`],it=[`disabled`],at={"aria-live":`polite`},ot=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,st=y({__name:`CoffeeMap`,setup(t){let r=[{id:`wifi`,label:`Wi-Fi`},{id:`outdoor`,label:`Outdoor seating`}],i=[{id:`market`,name:`Market Street Coffee`,point:[47.6095,-122.3415],amenities:[`wifi`,`outdoor`]},{id:`pine`,name:`Pine & Press`,point:[47.613,-122.3374],amenities:[`wifi`]},{id:`harbor`,name:`Harbor Roasters`,point:[47.6063,-122.3398],amenities:[`outdoor`]},{id:`union`,name:`Union Espresso`,point:[47.6091,-122.3307],amenities:[`wifi`]},{id:`garden`,name:`Garden Cup`,point:[47.615,-122.3339],amenities:[`outdoor`,`wifi`]},{id:`corner`,name:`Corner Kettle`,point:[47.604,-122.3327],amenities:[]}],a={center:[47.6095,-122.336],zoom:14,scrollWheelZoom:!1},o=H([]),c=J(()=>i.filter(e=>o.value.every(t=>e.amenities.includes(t)))),l=i.length;function u(e){let t=document.createElement(`div`),n=document.createElement(`strong`);n.textContent=e.name;let i=r.filter(({id:t})=>e.amenities.includes(t)).map(({label:e})=>e);return t.append(n,document.createElement(`br`),i.join(` · `)||`No listed amenities`),t}return(t,i)=>(A(),G(O,null,[S(L(z),{id:`coffee-example`,options:a,style:{height:`350px`},role:`region`,"aria-label":`Coffee shop map of Seattle`},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:ot}},null,8,[`options`]),S(L(Me),null,{default:B(()=>[(A(!0),G(O,null,n(c.value,e=>(A(),E(L(M),{id:e.id,key:e.id,position:e.point,options:{title:e.name,alt:e.name}},{default:B(()=>[S(L(F),{options:{content:u(e)}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1})]),_:1}),K(`div`,tt,[K(`fieldset`,nt,[i[2]||=K(`legend`,null,`Filter by amenities`,-1),(A(),G(O,null,n(r,t=>K(`label`,{key:t.id},[m(K(`input`,{"onUpdate:modelValue":i[0]||=e=>o.value=e,type:`checkbox`,value:t.id},null,8,rt),[[e,o.value]]),s(` `+V(t.label),1)])),64)),K(`button`,{type:`button`,disabled:!o.value.length,onClick:i[1]||=e=>o.value=[]},` Clear filters `,8,it)]),K(`p`,at,[K(`strong`,null,V(c.value.length),1),s(` of `+V(L(l))+` sample cafés shown `,1)]),i[3]||=K(`small`,null,`Click a pin to see the café’s amenities. Names and locations are fictional.`,-1)])],64))}}),ct=`<script setup lang="ts">
import type { LatLngTuple, MapOptions } from 'leaflet';
import { computed, ref } from 'vue';
import { LLayerGroup, LMap, LMarker, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

type Amenity = 'wifi' | 'outdoor';
const filters: { id: Amenity; label: string }[] = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'outdoor', label: 'Outdoor seating' },
];
const cafes: {
  id: string;
  name: string;
  point: LatLngTuple;
  amenities: Amenity[];
}[] = [
  {
    id: 'market',
    name: 'Market Street Coffee',
    point: [47.6095, -122.3415],
    amenities: ['wifi', 'outdoor'],
  },
  {
    id: 'pine',
    name: 'Pine & Press',
    point: [47.613, -122.3374],
    amenities: ['wifi'],
  },
  {
    id: 'harbor',
    name: 'Harbor Roasters',
    point: [47.6063, -122.3398],
    amenities: ['outdoor'],
  },
  {
    id: 'union',
    name: 'Union Espresso',
    point: [47.6091, -122.3307],
    amenities: ['wifi'],
  },
  {
    id: 'garden',
    name: 'Garden Cup',
    point: [47.615, -122.3339],
    amenities: ['outdoor', 'wifi'],
  },
  {
    id: 'corner',
    name: 'Corner Kettle',
    point: [47.604, -122.3327],
    amenities: [],
  },
];
const mapOptions: MapOptions = {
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
    amenities.join(' · ') || 'No listed amenities'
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
    aria-label="Coffee shop map of Seattle"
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
      <legend>Filter by amenities</legend>
      <label v-for="filter in filters" :key="filter.id">
        <input v-model="selected" type="checkbox" :value="filter.id" />
        {{ filter.label }}
      </label>
      <button type="button" :disabled="!selected.length" @click="selected = []">
        Clear filters
      </button>
    </fieldset>
    <p aria-live="polite">
      <strong>{{ visible.length }}</strong> of {{ totalCafes }} sample cafés
      shown
    </p>
    <small
      >Click a pin to see the café’s amenities. Names and locations are
      fictional.</small
    >
  </div>
</template>
`,lt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,ut=y({__name:`CampusGuide`,setup(e){let t={center:[51.7585,-1.2605],zoom:16,scrollWheelZoom:!1},n=[[51.75914,-1.26275],[51.7592,-1.25857],[51.75746,-1.25842],[51.75738,-1.26258]];function r(e,t,[n,r],i){let a=document.createElement(`div`),o=document.createElement(`strong`);return o.textContent=e,a.append(o,document.createElement(`br`),t),new ae([[n-18e-5,r-3e-4],[n+18e-5,r+3e-4]],{color:i,weight:2,fillOpacity:.45}).bindPopup(a)}let i=new k([r(`Alder Hall`,`Teaching · lecture rooms`,[51.7587,-1.2618],`#175f46`),r(`Fern Studio`,`Teaching · design workshops`,[51.75805,-1.26065],`#175f46`)]),a=new k([r(`Orchard Café`,`Dining · coffee and snacks`,[51.75853,-1.26005],`#98500f`),r(`Common Table`,`Dining · food hall`,[51.75783,-1.26156],`#98500f`)]),o={Teaching:i,Dining:a,Parking:new k([r(`North Lot`,`Parking · visitor bays`,[51.75892,-1.2593],`#4e4aa2`),r(`South Lot`,`Parking · accessible bays`,[51.75772,-1.25925],`#4e4aa2`)])},s=!1;function c(e){s||(s=!0,e.target.addLayer(i).addLayer(a))}return(e,r)=>(A(),G(O,null,[S(L(z),{id:`campus-example`,options:t,style:{height:`350px`},role:`region`,"aria-label":`Fictional campus map with a layer switcher`,onLayeradd:c},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:lt}},null,8,[`options`]),S(L(me),{latlngs:n,options:{color:`#253b32`,weight:2,dashArray:`5 7`,fill:!1,interactive:!1}}),S(L(Pe),{overlays:o,options:{collapsed:!1}})]),_:1}),r[0]||=K(`div`,{class:`demo-controls`},[K(`p`,null,` Use the map’s checkboxes to show or hide teaching, dining, and parking. Click a footprint to see what it represents. `),K(`ul`,{class:`component-tags`,"aria-label":`Layer colors`},[K(`li`,null,`Green · Teaching`),K(`li`,null,`Amber · Dining`),K(`li`,null,`Purple · Parking`)]),K(`small`,null,`This sample campus and its buildings are fictional.`)],-1)],64))}}),dt=`<script setup lang="ts">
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

const mapOptions: MapOptions = {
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
    'Alder Hall',
    'Teaching · lecture rooms',
    [51.7587, -1.2618],
    '#175f46'
  ),
  building(
    'Fern Studio',
    'Teaching · design workshops',
    [51.75805, -1.26065],
    '#175f46'
  ),
]);
const dining = new LayerGroup([
  building(
    'Orchard Café',
    'Dining · coffee and snacks',
    [51.75853, -1.26005],
    '#98500f'
  ),
  building(
    'Common Table',
    'Dining · food hall',
    [51.75783, -1.26156],
    '#98500f'
  ),
]);
const parking = new LayerGroup([
  building(
    'North Lot',
    'Parking · visitor bays',
    [51.75892, -1.2593],
    '#4e4aa2'
  ),
  building(
    'South Lot',
    'Parking · accessible bays',
    [51.75772, -1.25925],
    '#4e4aa2'
  ),
]);
const overlays = { Teaching: teaching, Dining: dining, Parking: parking };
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
    aria-label="Fictional campus map with a layer switcher"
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
      Use the map’s checkboxes to show or hide teaching, dining, and parking.
      Click a footprint to see what it represents.
    </p>
    <ul class="component-tags" aria-label="Layer colors">
      <li>Green · Teaching</li>
      <li>Amber · Dining</li>
      <li>Purple · Parking</li>
    </ul>
    <small>This sample campus and its buildings are fictional.</small>
  </div>
</template>
`,ft={class:`demo-controls`},pt={class:`demo-buttons`,role:`group`,"aria-label":`Compare routes`},mt=[`aria-pressed`,`onClick`],ht={"aria-live":`polite`},gt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,_t=y({__name:`TrailComparison`,setup(e){let t={center:[54.579,-3.131],zoom:12,scrollWheelZoom:!1},r=[[54.5961,-3.1388],[54.5934,-3.1358],[54.5892,-3.1332],[54.5852,-3.1305],[54.5814,-3.1307],[54.5772,-3.1325]],i=[...r,[54.5734,-3.1303],[54.5691,-3.1263],[54.5659,-3.1227],[54.5629,-3.1162]],a=[{id:`shore`,name:`Lakeside walk`,color:`#176447`,points:r,stops:[{label:`Start · Keswick`,index:0},{label:`Finish · Lakeside viewpoint`,index:r.length-1}]},{id:`woodland`,name:`Woodland extension`,color:`#5144a0`,points:i,stops:[{label:`Start · Keswick`,index:0},{label:`Waypoint · Lakeside viewpoint`,index:r.length-1},{label:`Finish · Woodland viewpoint`,index:i.length-1}]}],o=H(a[0]);function l(e){return`${(e.slice(1).reduce((t,n,r)=>t+new c(e[r]).distanceTo(new c(n)),0)/1e3).toFixed(1)} km`}return(e,r)=>(A(),G(O,null,[S(L(z),{id:`trails-example`,options:t,style:{height:`350px`},role:`region`,"aria-label":`Compare two example trails near Derwentwater`},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:gt}},null,8,[`options`]),S(L(R),{latlngs:o.value.points,options:{color:o.value.color,weight:5}},null,8,[`latlngs`,`options`]),(A(!0),G(O,null,n(o.value.stops,e=>(A(),E(L(M),{id:`${o.value.id}-${e.index}`,key:`${o.value.id}-${e.index}`,position:o.value.points[e.index],options:{title:e.label,alt:e.label}},{default:B(()=>[S(L(Ne),{options:{content:e.label,direction:`top`}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128)),S(L(Fe),{options:{imperial:!1}})]),_:1}),K(`div`,ft,[K(`div`,pt,[(A(),G(O,null,n(a,e=>K(`button`,{key:e.id,type:`button`,"aria-pressed":e.id===o.value.id,onClick:t=>o.value=e},V(e.name)+` · `+V(l(e.points)),9,mt)),64))]),K(`p`,ht,[K(`strong`,null,V(o.value.name),1),s(` · `+V(l(o.value.points))+` · `+V(o.value.stops.length)+` marked stops `,1)]),r[0]||=K(`small`,null,`Hover or focus a pin to view its label. Distances follow the sample lines; these are not navigation routes.`,-1)])],64))}}),vt=`<script setup lang="ts">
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

const mapOptions: MapOptions = {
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
    name: 'Lakeside walk',
    color: '#176447',
    points: shore,
    stops: [
      { label: 'Start · Keswick', index: 0 },
      { label: 'Finish · Lakeside viewpoint', index: shore.length - 1 },
    ],
  },
  {
    id: 'woodland',
    name: 'Woodland extension',
    color: '#5144a0',
    points: extension,
    stops: [
      { label: 'Start · Keswick', index: 0 },
      { label: 'Waypoint · Lakeside viewpoint', index: shore.length - 1 },
      { label: 'Finish · Woodland viewpoint', index: extension.length - 1 },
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
  return \`\${(meters / 1000).toFixed(1)} km\`;
}
<\/script>

<template>
  <LMap
    id="trails-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Compare two example trails near Derwentwater"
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
    <div class="demo-buttons" role="group" aria-label="Compare routes">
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
      {{ route.stops.length }} marked stops
    </p>
    <small
      >Hover or focus a pin to view its label. Distances follow the sample
      lines; these are not navigation routes.</small
    >
  </div>
</template>
`,yt={class:`demo-controls`},bt={class:`demo-buttons`},xt={class:`demo-range`,for:`bus-time`},St={"aria-hidden":`true`},Ct=[`value`],X=60,wt=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Tt=y({__name:`BusPlayback`,setup(e){let t=[{name:`Van Ness`,point:[37.7751,-122.4193]},{name:`Civic Center`,point:[37.7792,-122.4137]},{name:`Powell Street`,point:[37.7841,-122.4077]},{name:`Montgomery Street`,point:[37.7891,-122.4011]},{name:`Embarcadero`,point:[37.7929,-122.3968]}],r=t.map(e=>e.point),i=[{id:`bus-12`,name:`Bus 12`,offset:0,icon:new _e({color:`#176447`})},{id:`bus-27`,name:`Bus 27`,offset:18,icon:new _e({color:`#92400e`})}],a=X/(t.length-1),o={center:[37.784,-122.408],zoom:13,scrollWheelZoom:!1},c=H(0),l=H(!1),u=0,d,f=J(()=>i.map(e=>{let n=Math.min((c.value+e.offset)/a,t.length-1),r=Math.min(Math.floor(n),t.length-2),i=n-r,[o,s]=[t[r].point,t[r+1].point],l=[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i],u=n<t.length-1?`Next stop: ${t[r+1].name}`:`At the terminus`,d=(s[1]-o[1])*Math.cos(o[0]*Math.PI/180),f=Math.atan2(d,s[0]-o[0])*180/Math.PI;return{...e,position:l,status:u,rotation:f}}));function p(e){c.value=Math.min(X,c.value+(e-(d??e))*.004),d=e,c.value<X?u=requestAnimationFrame(p):m()}function m(){cancelAnimationFrame(u),d=void 0,l.value=!1}function h(){if(l.value)return m();c.value===X&&(c.value=0),l.value=!0,u=requestAnimationFrame(p)}function g(e){m(),c.value=e.target.valueAsNumber}return q(m),(e,t)=>(A(),G(O,null,[S(L(z),{id:`bus-example`,options:o,style:{height:`350px`},role:`region`,"aria-label":`Simulated bus movement along Market Street`},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:wt}},null,8,[`options`]),S(L(R),{latlngs:L(r),options:{color:`#176447`,weight:5,opacity:.8}},null,8,[`latlngs`]),(A(!0),G(O,null,n(f.value,e=>(A(),E(L(M),{key:e.id,id:e.id,position:e.position,options:{title:e.name,alt:e.name,icon:e.icon,rotation:e.rotation}},{default:B(()=>[S(L(F),null,{default:B(()=>[s(V(e.name)+` · `+V(e.status),1)]),_:2},1024)]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1}),K(`div`,yt,[K(`div`,bt,[K(`button`,{type:`button`,onClick:h},V(l.value?`Pause`:`Play`),1)]),K(`label`,xt,[K(`span`,null,[t[0]||=s(`Simulation time `,-1),K(`span`,St,V(Math.floor(c.value))+` / `+V(X)+` s`,1)]),K(`input`,{id:`bus-time`,type:`range`,min:`0`,max:X,value:Math.floor(c.value),onInput:g},null,40,Ct)]),t[1]||=K(`small`,null,`Two buses follow a sample corridor at 4× speed. Click a bus for its next stop. No live transit data is used.`,-1)])],64))}}),Et=`<script setup lang="ts">
import { DefaultIcon, type LatLngTuple, type MapOptions } from 'leaflet';
import { computed, onBeforeUnmount, ref } from 'vue';
import { LMap, LMarker, LPolyline, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const stops: { name: string; point: LatLngTuple }[] = [
  { name: 'Van Ness', point: [37.7751, -122.4193] },
  { name: 'Civic Center', point: [37.7792, -122.4137] },
  { name: 'Powell Street', point: [37.7841, -122.4077] },
  { name: 'Montgomery Street', point: [37.7891, -122.4011] },
  { name: 'Embarcadero', point: [37.7929, -122.3968] },
];
const line = stops.map((stop) => stop.point);
const vehicles = [
  {
    id: 'bus-12',
    name: 'Bus 12',
    offset: 0,
    icon: new DefaultIcon({ color: '#176447' }),
  },
  {
    id: 'bus-27',
    name: 'Bus 27',
    offset: 18,
    icon: new DefaultIcon({ color: '#92400e' }),
  },
];
const travelTime = 60;
const secondsPerLeg = travelTime / (stops.length - 1);
const mapOptions: MapOptions = {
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
        ? \`Next stop: \${stops[leg + 1].name}\`
        : 'At the terminus';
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
    aria-label="Simulated bus movement along Market Street"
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
        {{ playing ? 'Pause' : 'Play' }}
      </button>
    </div>
    <label class="demo-range" for="bus-time">
      <span
        >Simulation time
        <span aria-hidden="true"
          >{{ Math.floor(time) }} / {{ travelTime }} s</span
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
    <small
      >Two buses follow a sample corridor at 4× speed. Click a bus for its next
      stop. No live transit data is used.</small
    >
  </div>
</template>
`,Dt={class:`demo-controls`},Ot={class:`demo-buttons`,role:`group`,"aria-label":`Museum floors`},kt=[`aria-pressed`,`onClick`],At={class:`demo-buttons`,role:`group`,"aria-label":`Rooms on this floor`},jt=[`aria-pressed`,`onClick`],Mt={"aria-live":`polite`},Nt=440,Z=240,Pt=76,Ft=y({__name:`IndoorGuide`,setup(e){let t=[{name:`Ground floor`,rooms:[{name:`Welcome desk`,description:`Tickets, information and accessible entry.`,x:18,y:22,width:130},{name:`Main gallery`,description:`Start here for the museum highlights.`,x:164,y:22,width:258},{name:`Museum shop`,description:`Books, prints and gifts.`,x:18,y:142,width:168},{name:`Courtyard café`,description:`Seating and refreshments beside the courtyard.`,x:202,y:142,width:220}]},{name:`First floor`,rooms:[{name:`Design gallery`,description:`Furniture, posters and industrial design.`,x:18,y:22,width:235},{name:`Reading room`,description:`A quiet room for the museum’s reference collection.`,x:269,y:22,width:153},{name:`Workshop`,description:`Hands-on sessions and school visits.`,x:18,y:142,width:210},{name:`Print archive`,description:`Rotating selections from the print collection.`,x:244,y:142,width:178}]}],r=[[0,0],[Z,Nt]],i={crs:ke,center:[Z/2,Nt/2],zoom:-1,minZoom:-3,maxZoom:2,zoomSnap:.25,zoomDelta:.5,scrollWheelZoom:!1,attributionControl:!1},a=new je({className:``,iconSize:[16,16],iconAnchor:[8,8],popupAnchor:[0,-8],html:`<span aria-hidden="true" style="display:block;width:16px;height:16px;background:#176447;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #176447"></span>`}),o=H(0),c=J(()=>t[o.value]),l=H(0),u=J(()=>c.value.rooms[l.value]),d=J(()=>{let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`);t.setAttribute(`viewBox`,`0 0 ${Nt} ${Z}`),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,`${c.value.name} museum floor plan`);function n(n,r,i,a,o,s){let c=document.createElementNS(e,`rect`);for(let[e,t]of Object.entries({x:n,y:r,width:i,height:a,fill:o,stroke:s,"stroke-width":2,rx:3}))c.setAttribute(e,String(t));t.append(c)}n(1,1,438,238,o.value===0?`#fbf4e0`:`#e8edf9`,`#425a50`);for(let r of c.value.rooms){n(r.x,r.y,r.width,Pt,`#f8fcf6`,`#8b9f93`);let i=document.createElementNS(e,`text`);i.setAttribute(`x`,String(r.x+r.width/2)),i.setAttribute(`y`,String(r.y+27)),i.setAttribute(`text-anchor`,`middle`),i.setAttribute(`font-family`,`system-ui, sans-serif`),i.setAttribute(`font-size`,`14`),i.setAttribute(`fill`,`#20352e`),i.textContent=r.name,t.append(i)}return t});function f(e){return[Z-(e.y+50),e.x+e.width/2]}function p(e){o.value=e,l.value=0}let m=!1;function h(e){if(m)return;m=!0;let t=e.target,n=()=>t.fitBounds(r,{padding:[20,20],maxZoom:0,animate:!1});n(),t.on(`resize`,n),t.once(`unload`,()=>t.off(`resize`,n))}return(e,m)=>(A(),G(O,null,[S(L(z),{id:`indoor-example`,options:i,style:{height:`350px`},role:`region`,"aria-label":`Indoor map of a fictional museum`,onLayeradd:h},{default:B(()=>[(A(),E(L(ue),{key:o.value,svg:d.value,bounds:r},null,8,[`svg`])),(A(!0),G(O,null,n(c.value.rooms,(e,t)=>(A(),E(L(M),{key:`${o.value}-${t}`,id:`museum-room-${o.value}-${t}`,position:f(e),options:{icon:L(a),title:e.name},onClick:e=>l.value=t},{default:B(()=>[S(L(F),{options:{content:e.description}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`,`onClick`]))),128))]),_:1}),K(`div`,Dt,[K(`div`,Ot,[(A(),G(O,null,n(t,(e,t)=>K(`button`,{key:e.name,type:`button`,"aria-pressed":o.value===t,onClick:e=>p(t)},V(e.name),9,kt)),64))]),K(`div`,At,[(A(!0),G(O,null,n(c.value.rooms,(e,t)=>(A(),G(`button`,{key:e.name,type:`button`,"aria-pressed":l.value===t,onClick:e=>l.value=t},V(e.name),9,jt))),128))]),K(`p`,Mt,[K(`strong`,null,V(u.value.name),1),s(` · `+V(u.value.description),1)]),m[0]||=K(`small`,null,`The floor plans are drawn as SVG. This demo uses local building coordinates, not map tiles.`,-1)])],64))}}),It=`<script setup lang="ts">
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

type Room = {
  name: string;
  description: string;
  x: number;
  y: number;
  width: number;
};
const floors: { name: string; rooms: Room[] }[] = [
  {
    name: 'Ground floor',
    rooms: [
      {
        name: 'Welcome desk',
        description: 'Tickets, information and accessible entry.',
        x: 18,
        y: 22,
        width: 130,
      },
      {
        name: 'Main gallery',
        description: 'Start here for the museum highlights.',
        x: 164,
        y: 22,
        width: 258,
      },
      {
        name: 'Museum shop',
        description: 'Books, prints and gifts.',
        x: 18,
        y: 142,
        width: 168,
      },
      {
        name: 'Courtyard café',
        description: 'Seating and refreshments beside the courtyard.',
        x: 202,
        y: 142,
        width: 220,
      },
    ],
  },
  {
    name: 'First floor',
    rooms: [
      {
        name: 'Design gallery',
        description: 'Furniture, posters and industrial design.',
        x: 18,
        y: 22,
        width: 235,
      },
      {
        name: 'Reading room',
        description: 'A quiet room for the museum’s reference collection.',
        x: 269,
        y: 22,
        width: 153,
      },
      {
        name: 'Workshop',
        description: 'Hands-on sessions and school visits.',
        x: 18,
        y: 142,
        width: 210,
      },
      {
        name: 'Print archive',
        description: 'Rotating selections from the print collection.',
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
  svg.setAttribute('aria-label', \`\${floor.value.name} museum floor plan\`);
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
    aria-label="Indoor map of a fictional museum"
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
    <div class="demo-buttons" role="group" aria-label="Museum floors">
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
    <div class="demo-buttons" role="group" aria-label="Rooms on this floor">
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
    <small
      >The floor plans are drawn as SVG. This demo uses local building
      coordinates, not map tiles.</small
    >
  </div>
</template>
`,Lt={class:`demo-controls`},Rt={class:`demo-buttons`},zt={"aria-live":`polite`},Bt={key:0,class:`demo-export`},Vt=[`value`],Ht={role:`status`},Ut=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Wt=y({__name:`BoundsExport`,setup(e){let t={center:[51.508,-.11],zoom:13,minZoom:11,maxBounds:[[51.43,-.28],[51.62,.04]],maxBoundsViscosity:1,scrollWheelZoom:!1,doubleClickZoom:!1},n=H(),r=H(),i=H(),o=H(``),s=J(()=>{if(!n.value||!r.value)return;let[e,t]=[n.value,r.value],i=Math.min(e[0],t[0]),a=Math.max(e[0],t[0]),o=Math.min(e[1],t[1]),s=Math.max(e[1],t[1]);if(i!==a&&o!==s)return[[i,o],[a,s]]}),c=J(()=>{if(!s.value)return``;let[[e,t],[n,r]]=s.value;return JSON.stringify({type:`Feature`,properties:{},geometry:{type:`Polygon`,coordinates:[[[t,e],[r,e],[r,n],[t,n],[t,e]]]}},null,2)});h(c,()=>{o.value=``});function l(e,t){return[Number(e.toFixed(6)),Number(t.toFixed(6))]}function u(e){if(!(`latlng`in e))return;let t=l(e.latlng.lat,e.latlng.lng);!n.value||r.value?(n.value=t,r.value=void 0):r.value=t}function d(e,t){let{lat:i,lng:a}=t.target.getLatLng();(e===`first`?n:r).value=l(i,a)}function f(){n.value=r.value=void 0}function p(){n.value=[51.502,-.121],r.value=[51.514,-.099]}async function m(){let e=c.value;if(e)try{await navigator.clipboard.writeText(e),c.value===e&&(o.value=`GeoJSON copied.`)}catch{if(c.value!==e)return;i.value?.focus(),i.value?.select(),o.value=`Clipboard unavailable. The GeoJSON is selected for manual copying.`}}return(e,l)=>(A(),G(O,null,[S(L(z),{id:`selection-example`,options:t,style:{height:`350px`},role:`region`,"aria-label":`Draw a rectangle on a London map`,onClick:u},{default:B(()=>[S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ut}},null,8,[`options`]),s.value?(A(),E(L(D),{key:0,"lat-lng-bounds":s.value,options:{color:`#176447`,weight:3,fillOpacity:.2,interactive:!1}},null,8,[`lat-lng-bounds`])):a(``,!0),n.value?(A(),E(L(M),{key:1,id:`selection-first`,position:n.value,options:{draggable:!0,title:`Drag corner A`},onDragend:l[0]||=e=>d(`first`,e)},null,8,[`position`])):a(``,!0),r.value?(A(),E(L(M),{key:2,id:`selection-second`,position:r.value,options:{draggable:!0,title:`Drag corner B`},onDragend:l[1]||=e=>d(`second`,e)},null,8,[`position`])):a(``,!0)]),_:1}),K(`div`,Lt,[K(`div`,Rt,[K(`button`,{type:`button`,onClick:p},`Use sample bounds`),n.value?(A(),G(`button`,{key:0,type:`button`,onClick:f},`Clear selection`)):a(``,!0),c.value?(A(),G(`button`,{key:1,type:`button`,onClick:m},` Copy GeoJSON `)):a(``,!0)]),K(`p`,zt,V(s.value?`Drag either pin to adjust the rectangle, or click the map to start over.`:r.value?`Drag a pin so the rectangle has both width and height.`:n.value?`Click a second corner.`:`Click two corners on the map, or use the sample bounds.`),1),c.value?(A(),G(`label`,Bt,[l[2]||=K(`span`,null,`GeoJSON preview`,-1),K(`textarea`,{ref_key:`exportField`,ref:i,value:c.value,rows:`5`,readonly:``,spellcheck:`false`},null,8,Vt)])):a(``,!0),K(`p`,Ht,V(o.value),1)])],64))}}),Gt=`<script setup lang="ts">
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

const mapOptions: MapOptions = {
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
    if (geojson.value === snapshot) copyStatus.value = 'GeoJSON copied.';
  } catch {
    if (geojson.value !== snapshot) return;
    exportField.value?.focus();
    exportField.value?.select();
    copyStatus.value =
      'Clipboard unavailable. The GeoJSON is selected for manual copying.';
  }
}
<\/script>

<template>
  <LMap
    id="selection-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Draw a rectangle on a London map"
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
      :options="{ draggable: true, title: 'Drag corner A' }"
      @dragend="moveCorner('first', $event)"
    />
    <LMarker
      v-if="second"
      id="selection-second"
      :position="second"
      :options="{ draggable: true, title: 'Drag corner B' }"
      @dragend="moveCorner('second', $event)"
    />
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons">
      <button type="button" @click="useSample">Use sample bounds</button>
      <button v-if="first" type="button" @click="clear">Clear selection</button>
      <button v-if="geojson" type="button" @click="copyGeoJson">
        Copy GeoJSON
      </button>
    </div>
    <p aria-live="polite">
      {{
        bounds
          ? 'Drag either pin to adjust the rectangle, or click the map to start over.'
          : second
            ? 'Drag a pin so the rectangle has both width and height.'
            : first
              ? 'Click a second corner.'
              : 'Click two corners on the map, or use the sample bounds.'
      }}
    </p>
    <label v-if="geojson" class="demo-export">
      <span>GeoJSON preview</span>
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
`,Kt={class:`demo-toolbar`},qt=[`onClick`],Jt={class:`demo-toolbar`},Yt={class:`demo-note`},Xt=11,Zt=17,Qt=y({__name:`ViewSync`,setup(e){let t=[{id:`park`,name:`Jardin du Luxembourg`,point:[48.8469,2.3372],walk:15,bike:6},{id:`museum`,name:`Musée d’Orsay`,point:[48.86,2.3266],walk:22,bike:9},{id:`square`,name:`Place des Vosges`,point:[48.8556,2.3655],walk:28,bike:11}],r=[48.855,2.346],i=H([...r]),a=H(13),o=H(`walk`),c=J(()=>o.value===`walk`?`Walking`:`Cycling`),l={"Enter fullscreen":`Passer en plein écran`,"Exit fullscreen":`Quitter le plein écran`},u={minZoom:Xt,maxZoom:Zt,scrollWheelZoom:!1,translate:e=>l[e]},d={autoPan:!1},f={direction:`top`,offset:[0,-10]},p={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`};function h(e=r,t=13){i.value=[...e],a.value=t}return(e,r)=>(A(),G(O,null,[K(`div`,Kt,[K(`button`,{class:`demo-button`,type:`button`,onClick:r[0]||=e=>h()},` City overview `),(A(),G(O,null,n(t,e=>K(`button`,{key:e.id,class:`demo-button`,type:`button`,onClick:t=>h(e.point,15)},V(e.name),9,qt)),64))]),S(L(z),{id:`view-sync-example`,center:i.value,"onUpdate:center":r[2]||=e=>i.value=e,zoom:a.value,"onUpdate:zoom":r[3]||=e=>a.value=e,options:u,style:{height:`350px`},role:`region`,"aria-label":`Interactive map of Paris landmarks`},{default:B(()=>[S(L(Ie)),S(L(U),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:p}),(A(),G(O,null,n(t,e=>S(L(M),{id:`view-sync-${e.id}`,key:e.id,position:e.point,options:{alt:e.name}},{default:B(()=>[S(L(Ne),{options:f},{default:B(()=>[s(V(e.name)+` · `+V(e[o.value])+` min `,1)]),_:2},1024),S(L(F),{options:d},{default:B(()=>[K(`strong`,null,V(e.name),1),K(`div`,null,V(c.value)+` · `+V(e[o.value])+` min (simulated)`,1),K(`button`,{type:`button`,onClick:r[1]||=e=>o.value=o.value===`walk`?`bike`:`walk`},` Switch to `+V(o.value===`walk`?`cycling`:`walking`),1)]),_:2},1024)]),_:2},1032,[`id`,`position`,`options`])),64))]),_:1},8,[`center`,`zoom`]),K(`div`,Jt,[K(`label`,null,[s(` Zoom `+V(a.value)+` `,1),m(K(`input`,{"onUpdate:modelValue":r[4]||=e=>a.value=e,type:`range`,min:Xt,max:Zt},null,512),[[j,a.value,void 0,{number:!0}]])]),K(`p`,Yt,` Center: `+V(i.value[0].toFixed(4))+`, `+V(i.value[1].toFixed(4)),1)])],64))}}),$t=`<script setup lang="ts">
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

const stops: {
  id: string;
  name: string;
  point: LatLngTuple;
  walk: number;
  bike: number;
}[] = [
  {
    id: 'park',
    name: 'Jardin du Luxembourg',
    point: [48.8469, 2.3372],
    walk: 15,
    bike: 6,
  },
  {
    id: 'museum',
    name: 'Musée d’Orsay',
    point: [48.86, 2.3266],
    walk: 22,
    bike: 9,
  },
  {
    id: 'square',
    name: 'Place des Vosges',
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
  mode.value === 'walk' ? 'Walking' : 'Cycling'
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
  translate: (text) => translations[text],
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
  <div class="demo-toolbar">
    <button class="demo-button" type="button" @click="focus()">
      City overview
    </button>
    <button
      v-for="stop in stops"
      :key="stop.id"
      class="demo-button"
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
    aria-label="Interactive map of Paris landmarks"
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
        {{ stop.name }} · {{ stop[mode] }} min
      </LTooltip>
      <LPopup :options="popupOptions">
        <strong>{{ stop.name }}</strong>
        <div>{{ modeLabel }} · {{ stop[mode] }} min (simulated)</div>
        <button type="button" @click="mode = mode === 'walk' ? 'bike' : 'walk'">
          Switch to {{ mode === 'walk' ? 'cycling' : 'walking' }}
        </button>
      </LPopup>
    </LMarker>
  </LMap>
  <div class="demo-toolbar">
    <label>
      Zoom {{ zoom }}
      <input v-model.number="zoom" type="range" :min="minZoom" :max="maxZoom" />
    </label>
    <p class="demo-note">
      Center: {{ center[0].toFixed(4) }}, {{ center[1].toFixed(4) }}
    </p>
  </div>
</template>
`,en={class:`demo-controls`},tn={class:`demo-buttons`,role:`group`,"aria-label":`Choose a harbor survey point`},nn=[`onClick`],rn={"aria-live":`polite`},an=111320,on=y({__name:`ProjectedHarbor`,setup(e){let t=[50.89,-1.4],r=an*Math.cos(t[0]*Math.PI/180);class i extends Oe{static code=`LOCAL:HARBOR`;static resolutions=[8,4,2,1,.5];static transformation=new o(1,900,-1,550);static projection={bounds:new x([-900,-550],[900,550]),project({lat:e,lng:n}){return new g((n-t[1])*r,(e-t[0])*an)},unproject({x:e,y:n}){return new c(t[0]+n/an,t[1]+e/r)}}}function a(e,t){let{lat:n,lng:r}=i.unproject(new g(e,t));return[n,r]}function s(e,t,n,r){return[a(e,t),a(n,r)]}let l=s(-900,-550,900,550),u=[...[-800,-600,-400,-200,0,200,400,600,800].map(e=>[a(e,-550),a(e,550)]),...[-400,-200,0,200,400].map(e=>[a(-900,e),a(900,e)])],d=[s(-570,-90,-340,400),s(-115,-310,115,400),s(340,-90,570,400)],f=[{name:`West pier`,position:a(-450,0)},{name:`Survey origin`,position:a(0,0)},{name:`East pier`,position:a(450,0)}],p={crs:i,minZoom:1,maxZoom:4,zoomSnap:.5,zoomDelta:.5,scrollWheelZoom:!1,maxBounds:l},m=H([...t]),h=H(1),_=H([...t]),v=J(()=>i.project(new c(_.value))),y=J(()=>1/i.scale(h.value));function b(e,t=!1){_.value=e,t&&(m.value=[...e])}function C({latlng:e}){b([e.lat,e.lng])}return(e,t)=>(A(),G(O,null,[S(L(z),{id:`projected-harbor-example`,center:m.value,"onUpdate:center":t[0]||=e=>m.value=e,zoom:h.value,"onUpdate:zoom":t[1]||=e=>h.value=e,options:p,style:{height:`350px`,background:`#dcecf2`},role:`region`,"aria-label":`Fictional harbor on a local coordinate grid`,onClick:C},{default:B(()=>[S(L(D),{"lat-lng-bounds":L(l),options:{color:`#245269`,weight:2,fill:!1,interactive:!1}},null,8,[`lat-lng-bounds`]),(A(),G(O,null,n(d,(e,t)=>S(L(D),{key:t,"lat-lng-bounds":e,options:{color:`#455447`,fillColor:`#f2dfb2`,fillOpacity:.85,weight:2,interactive:!1}},null,8,[`lat-lng-bounds`])),64)),S(L(R),{latlngs:u,options:{color:`#245269`,weight:1,opacity:.45,dashArray:`4 4`,interactive:!1}}),S(L(M),{id:`harbor-survey-pin`,position:_.value,options:{title:`Survey point`,alt:`Survey point`}},null,8,[`position`]),S(L(Fe),{options:{imperial:!1}})]),_:1},8,[`center`,`zoom`]),K(`div`,en,[K(`div`,tn,[(A(),G(O,null,n(f,e=>K(`button`,{key:e.name,type:`button`,onClick:t=>b(e.position,!0)},V(e.name),9,nn)),64))]),K(`output`,rn,` East `+V(Math.round(v.value.x))+` m · North `+V(Math.round(v.value.y))+` m · `+V(y.value.toFixed(2))+` m/px `,1),t[2]||=K(`small`,null,`Click the map to measure from the survey origin, or zoom to change the resolution. Grid lines are 200 m apart; the harbor is fictional.`,-1)])],64))}}),sn=`<script setup lang="ts">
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
  { name: 'West pier', position: at(-450, 0) },
  { name: 'Survey origin', position: at(0, 0) },
  { name: 'East pier', position: at(450, 0) },
];
const mapOptions: MapOptions = {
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
    aria-label="Fictional harbor on a local coordinate grid"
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
      :options="{ title: 'Survey point', alt: 'Survey point' }"
    />
    <LControlScale :options="{ imperial: false }" />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      aria-label="Choose a harbor survey point"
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
      East {{ Math.round(meters.x) }} m · North {{ Math.round(meters.y) }} m ·
      {{ resolution.toFixed(2) }} m/px
    </output>
    <small
      >Click the map to measure from the survey origin, or zoom to change the
      resolution. Grid lines are 200 m apart; the harbor is fictional.</small
    >
  </div>
</template>
`,cn={class:`demo-controls`},ln={class:`demo-buttons`,role:`group`,"aria-label":`Choose the WMS styles parameter`},un=[`aria-pressed`,`onClick`],dn={"aria-live":`polite`},fn={class:`demo-export`},pn=[`value`],mn=15,hn=11,gn=5,Q=256,_n=y({__name:`WmsRequest`,setup(e){let t=[{label:`Send a style`,value:`named`,param:`contours`},{label:`Clear with null`,value:`null`,param:null},{label:`Clear with undefined`,value:`undefined`,param:void 0}],r=H(`named`),i=W(),a=Object.assign(new g(mn,hn),{z:gn}),o=new g(a.x*Q,a.y*Q),c=o.add([Q,Q]),l=[T.pointToLatLng(o,a.z),T.pointToLatLng(c,a.z)],u={center:T.pointToLatLng(o.add([Q/2,Q/2]),a.z),zoom:a.z,zoomControl:!1,scrollWheelZoom:!1,doubleClickZoom:!1,boxZoom:!1,pinchZoom:!1,dragging:!1,keyboard:!1,attributionControl:!1},d=J(()=>({layers:`demo_elevation`,styles:t.find(e=>e.value===r.value)?.param,format:`image/png`,transparent:!0,bounds:[[-70,-170],[-65,-165]],noWrap:!0})),f=H(``),p=J(()=>f.value?new URL(f.value).searchParams.get(`styles`):null);function m({target:e}){e instanceof ne&&(i.value=e)}return h([i,r],()=>{f.value=i.value?.getTileUrl(a)??``},{flush:`post`}),(e,i)=>(A(),G(O,null,[S(L(z),{id:`wms-preview-example`,options:u,style:{height:`300px`,background:`#e7eff1`},role:`region`,"aria-label":`Map preview of one Web Mercator tile footprint`},{default:B(()=>[S(L(D),{"lat-lng-bounds":l,options:{color:`#176447`,weight:2,dashArray:`6 4`,fillOpacity:.12,interactive:!1}}),S(L(ge),{"base-url":`https://example.invalid/wms`,options:d.value,onAdd:m},null,8,[`options`])]),_:1}),K(`div`,cn,[K(`div`,ln,[(A(),G(O,null,n(t,e=>K(`button`,{key:e.value,type:`button`,"aria-pressed":r.value===e.value,onClick:t=>r.value=e.value},V(e.label),9,un)),64))]),K(`output`,dn,V(p.value?`styles=${p.value}`:`styles omitted`),1),K(`label`,fn,[i[0]||=s(` Generated GetMap URL `,-1),K(`textarea`,{rows:`3`,readonly:``,value:f.value,spellcheck:`false`},null,8,pn)]),K(`small`,null,`The square marks tile `+V(gn)+`/`+V(mn)+`/`+V(hn)+`. Leaflet generates the URL and bounding box locally; no WMS server is contacted.`)])],64))}}),vn=`<script setup lang="ts">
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

const modes = [
  { label: 'Send a style', value: 'named', param: 'contours' },
  { label: 'Clear with null', value: 'null', param: null },
  { label: 'Clear with undefined', value: 'undefined', param: undefined },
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
    aria-label="Map preview of one Web Mercator tile footprint"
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
      aria-label="Choose the WMS styles parameter"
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
      stylesSent ? \`styles=\${stylesSent}\` : 'styles omitted'
    }}</output>
    <label class="demo-export">
      Generated GetMap URL
      <textarea rows="3" readonly :value="url" spellcheck="false"></textarea>
    </label>
    <small
      >The square marks tile {{ tileZoom }}/{{ tileX }}/{{ tileY }}. Leaflet
      generates the URL and bounding box locally; no WMS server is
      contacted.</small
    >
  </div>
</template>
`,yn={id:`examples`,class:`examples-section shell`,"aria-labelledby":`examples-title`},bn={class:`section-heading`},xn={class:`example-picker`,role:`group`,"aria-label":`Choose a map example`},Sn=[`aria-pressed`,`onClick`],Cn={"aria-hidden":`true`},wn={id:`example-preview`,class:`example-preview`,"aria-labelledby":`example-name`},Tn={class:`example-intro`},En={id:`example-name`},Dn={class:`component-tags`,"aria-label":`Example components`},On={class:`example-live`},kn={class:`code-card`},An={class:`code-header`},jn=[`aria-label`],Mn={key:0,class:`copy-error`},Nn={key:0,class:`example-asset`},Pn={class:`sr-only`,role:`status`},Fn=y({__name:`ExampleGallery`,setup(e){let t=[{id:`view-sync`,label:`Map view sync`,title:`Explore Paris landmarks`,description:`Jump to a landmark, sync the map view with Vue state, or try the new fullscreen control with a French label. Switch travel modes in an open popup.`,components:[`LMap`,`LControlFullscreen`,`LPopup`,`LTooltip`],view:Qt,source:$t,file:`ViewSync.vue`},{id:`projected-harbor`,label:`Projected harbor`,title:`Survey a harbor on a meter grid`,description:`Pick a pier or click anywhere on the grid to read its local coordinates. Zoom to see how ProjectedCRS changes the resolution in meters per pixel.`,components:[`ProjectedCRS`,`LMap`,`LControlScale`],view:on,source:sn,file:`ProjectedHarbor.vue`},{id:`wms-request`,label:`WMS request`,title:`See which parameters a WMS server would receive`,description:`Toggle the styles parameter and inspect the GetMap URL generated by Leaflet. Clearing the value with null or undefined removes it from the URL.`,components:[`LTileLayerWMS`,`LRectangle`],view:_n,source:vn,file:`WmsRequest.vue`},{id:`zones`,label:`GeoJSON zones`,title:`Explore three London zones`,description:`Hover or select a zone to see feature styles, tooltips, and sample data from a GeoJSON collection.`,components:[`LGeojson`,`LTileLayer`],view:Ue,source:We,file:`GeoJsonZones.vue`},{id:`delivery`,label:`Delivery radius`,title:`Draw a shop’s delivery radius`,description:`Move a shop pin and adjust the radius to see a circle react to Vue state.`,components:[`LMarker`,`LCircle`],view:Je,source:Ye,file:`DeliveryRadius.vue`},{id:`history`,label:`Historical overlay`,title:`Compare two views of London`,description:`Blend a historical-style illustration with today’s basemap, or hide the overlay using a custom Leaflet control.`,components:[`LImageOverlay`,`LControl`],view:$e,source:et,file:`HistoricalOverlay.vue`},{id:`coffee`,label:`Coffee map`,title:`Find a café with the right amenities`,description:`Filter a group of Seattle café pins by Wi-Fi and outdoor seating, then open a pin to see its amenities.`,components:[`LLayerGroup`,`LMarker`,`LPopup`],view:st,source:ct,file:`CoffeeMap.vue`},{id:`campus`,label:`Campus guide`,title:`Explore a campus one layer at a time`,description:`Switch teaching, dining, and parking on independently with Leaflet’s layer control.`,components:[`LControlLayers`,`LPolygon`],view:ut,source:dt,file:`CampusGuide.vue`},{id:`trails`,label:`Trail comparison`,title:`Compare a lakeside walk and a longer trail`,description:`Switch routes to compare their distances and explore labeled stops along each line.`,components:[`LPolyline`,`LTooltip`,`LControlScale`],view:_t,source:vt,file:`TrailComparison.vue`},{id:`bus`,label:`Bus playback`,title:`Follow two buses along Market Street`,description:`Play or scrub the simulated timeline. Colored markers rotate along the route, and an open popup updates as the next stop changes.`,components:[`LMarker`,`LPolyline`,`LPopup`],view:Tt,source:Et,file:`BusPlayback.vue`},{id:`indoor`,label:`Indoor guide`,title:`Navigate a museum without map tiles`,description:`Switch floors and select a room on an SVG plan using the building’s own coordinate system.`,components:[`LSVGOverlay`,`LMarker`,`SimpleCRS`],view:Ft,source:It,file:`IndoorGuide.vue`},{id:`bounds`,label:`Bounds export`,title:`Draw a rectangle and export GeoJSON`,description:`Choose two corners, adjust them with draggable pins, and copy the resulting polygon.`,components:[`LRectangle`,`LMarker`],view:Wt,source:Gt,file:`BoundsExport.vue`}],r=H(0),i=J(()=>t[r.value]),o=J(()=>i.value.source.replace(`'../../src'`,`'vueleaflet'`)),c=H(``),u=H(!1);function d(e){e!==r.value&&(r.value=e,u.value=!1,c.value=``)}async function f(){let e=i.value.id;try{if(await navigator.clipboard.writeText(o.value),i.value.id!==e)return;u.value=!0,c.value=`Vue source copied.`}catch{if(i.value.id!==e)return;u.value=!1,c.value=`Clipboard unavailable. Select the source below to copy it manually.`}}return(e,p)=>(A(),G(`section`,yn,[p[3]||=K(`p`,{class:`eyebrow section-index`},`02 / EXAMPLES`,-1),K(`div`,bn,[p[0]||=K(`h2`,{id:`examples-title`},`Try it on the map.`,-1),K(`p`,null,V(t.length)+` interactive maps with copyable Vue source, built with Leaflet 2 beta. `,1)]),K(`div`,xn,[(A(),G(O,null,n(t,(e,t)=>K(`button`,{key:e.id,type:`button`,"aria-pressed":r.value===t,"aria-controls":`example-preview`,onClick:e=>d(t)},[K(`span`,Cn,V(String(t+1).padStart(2,`0`)),1),s(` `+V(e.label),1)],8,Sn)),64))]),K(`div`,wn,[K(`div`,Tn,[K(`div`,null,[K(`h3`,En,V(i.value.title),1),K(`p`,null,V(i.value.description),1)]),K(`ul`,Dn,[(A(!0),G(O,null,n(i.value.components,e=>(A(),G(`li`,{key:e},V(e),1))),128))])]),K(`div`,On,[(A(),E(v(i.value.view),{key:i.value.id}))]),(A(),G(`details`,{key:i.value.id,class:`example-source`},[K(`summary`,null,[p[1]||=s(`View Vue source `,-1),K(`span`,null,V(i.value.file),1)]),K(`div`,kn,[K(`div`,An,[K(`span`,null,V(i.value.file),1),K(`button`,{type:`button`,onClick:f},V(u.value?`Copied!`:`Copy code`),1)]),K(`pre`,{tabindex:`0`,"aria-label":`${i.value.file} source code`},[K(`code`,null,V(o.value),1)],8,jn),c.value&&!u.value?(A(),G(`p`,Mn,V(c.value),1)):a(``,!0)]),i.value.id===`history`?(A(),G(`p`,Nn,[...p[2]||=[s(` Also save `,-1),K(`a`,{href:`/london-sketch.svg`,download:``},`london-sketch.svg`,-1),s(` in your app’s `,-1),K(`code`,null,`public/`,-1),s(` directory. `,-1)]])):a(``,!0)])),K(`p`,Pn,V(c.value),1)]),p[4]||=l(`<aside class="vapor-callout" aria-labelledby="vapor-callout-title"><div><p class="eyebrow">EXPERIMENTAL / VUE 3.6 RC</p><h3 id="vapor-callout-title">Vue Vapor compatibility</h3><p>Try regular vueleaflet components inside a Vapor app.</p></div><a class="button secondary" href="/vapor/">Open Vapor demo <span aria-hidden="true">→</span></a></aside>`,1)]))}}),In={id:`main`},Ln={id:`top`,class:`hero shell`,"aria-labelledby":`hero-title`},Rn={class:`hero-copy`},zn={class:`install-line`},Bn={key:0,class:`copy-error`},Vn={class:`sr-only`,role:`status`},Hn={class:`map-card`,"aria-labelledby":`demo-caption`},Un={class:`map-viewport`},Wn={key:0,class:`tile-note`},Gn={class:`map-toolbar`},Kn=[`aria-pressed`],qn={class:`map-coordinates`},Jn={id:`components`,class:`components-section`,"aria-labelledby":`components-title`},Yn={class:`shell`},Xn={class:`feature-grid`},Zn={class:`feature-top`},Qn={viewBox:`0 0 24 24`,width:`24`,height:`24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},$n={key:0,d:`m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5`},er={key:1,d:`M7 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 0h9a3 3 0 1 1 0 6H8a3 3 0 0 0 0 6h9m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z`},tr={key:2,d:`M4 7h5m4 0h7M4 12h10m4 0h2M4 17h2m4 0h10M9 5v4m5 1v4m-8 1v4`},nr={class:`component-tags`,"aria-label":`Example components`},rr={id:`quickstart`,class:`quickstart shell`,"aria-labelledby":`quickstart-title`},ir=[`href`],ar={class:`code-card`},or={class:`code-header`},sr={key:0,class:`copy-error`},$=`https://github.com/brandonxiang/vueleaflet`,cr=`london-demo`,lr=13,ur=`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,dr=`npm install vueleaflet vue leaflet`,fr=`<script setup lang="ts">
import type { MapOptions } from 'leaflet';
import { LMap, LTileLayer, LMarker } from 'vueleaflet';
import 'leaflet/dist/leaflet.css';

const options: MapOptions = { center: [51.508, -0.111], zoom: 13 };
<\/script>

<template>
  <LMap id="my-map" :options="options" style="height: 360px">
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution: '© OpenStreetMap contributors' }"
    />
    <LMarker id="pin" :position="[51.508, -0.111]" />
  </LMap>
</template>`;r(y({__name:`Layout`,setup(e){let t=`${$}/blob/next/docs/components.md`,r=[51.508,-.111],i=H([...r]),o=H(lr),c={scrollWheelZoom:!1},u={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,maxZoom:19},d=[[51.5007,-.1246],[51.5011,-.1225],[51.502,-.1196],[51.5052,-.1166],[51.5073,-.1109],[51.508,-.1094],[51.5076,-.1055],[51.5083,-.1018],[51.5092,-.0986],[51.5109,-.0985],[51.5138,-.0984]],f=[{id:`westminster`,name:`Westminster`,point:d[0]},{id:`st-pauls`,name:`St Paul’s Cathedral`,point:d[d.length-1]}],p=new je({className:`demo-pin`,iconSize:[20,20],iconAnchor:[10,10],popupAnchor:[0,-10]}),m=H(!0),h=H(!1),g=J(()=>{let[e,t]=i.value;return`${Math.abs(e).toFixed(3)}° ${e<0?`S`:`N`} / ${Math.abs(t).toFixed(3)}° ${t<0?`W`:`E`}`});function _(e){e.target.once(`tileerror`,()=>{h.value=!0})}function v(){i.value=[...r],o.value=lr}let y=[{number:`01`,icon:`layers`,title:`Compose in Vue`,description:`Nest tile layers, markers, and popups like any other Vue components. Pass options through props and listen to Leaflet events in your template.`,components:[`LMap`,`LTileLayer`,`LMarker`]},{number:`02`,icon:`route`,title:`Draw on the map`,description:`Plot routes, draw boundaries, or render GeoJSON. Group related layers and update them as your application state changes.`,components:[`LPolyline`,`LPolygon`,`LGeojson`]},{number:`03`,icon:`controls`,title:`Add your own controls`,description:`Add a scale or layer switcher, or put your own Vue content inside a Leaflet control using a slot.`,components:[`LControl`,`LControlScale`,`LControlLayers`]}],b=H(``),x=H(``),C=H(``),w=J(()=>x.value===`example`?`Copied!`:`Copy code`);async function T(e,t){C.value=``;try{await navigator.clipboard.writeText(e),x.value=t,b.value=t===`example`?`Example code copied.`:`Install command copied.`}catch{x.value=``,C.value=t,b.value=`Clipboard unavailable. Select the text to copy it manually.`}}return(e,r)=>(A(),G(O,null,[r[27]||=K(`a`,{class:`skip-link`,href:`#main`},`Skip to content`,-1),K(`header`,{class:`site-header`},[K(`div`,{class:`shell header-inner`},[r[6]||=l(`<a class="wordmark" href="#top"><img src="/mark.svg" alt="" width="32" height="32">vueleaflet<span>.</span></a><nav aria-label="Main navigation"><a href="#components">Components</a><a href="#examples">Examples</a><a href="#quickstart">Quick start</a></nav>`,2),K(`a`,{class:`github-link`,href:$},[...r[5]||=[s(`GitHub `,-1),K(`span`,{"aria-hidden":`true`},`↗`,-1)]])])]),K(`main`,In,[K(`section`,Ln,[K(`div`,Rn,[r[10]||=K(`p`,{class:`eyebrow`},[K(`span`,{class:`status-dot`}),s(` VUE 3 COMPONENTS FOR LEAFLET `)],-1),r[11]||=K(`h1`,{id:`hero-title`},[s(`Build maps`),K(`br`),s(`the `),K(`em`,null,`Vue`),s(` way.`)],-1),r[12]||=K(`p`,{class:`hero-description`},` Make interactive maps with Vue components. Compose layers, markers, and controls in your template, with Leaflet doing the work underneath. `,-1),K(`div`,{class:`actions`},[r[8]||=K(`a`,{class:`button primary`,href:`#quickstart`},[s(`Get started `),K(`span`,{"aria-hidden":`true`},`↘`)],-1),K(`a`,{class:`button secondary`,href:t},[...r[7]||=[s(`Component docs `,-1),K(`span`,{"aria-hidden":`true`},`↗`,-1)]])]),K(`div`,zn,[r[9]||=K(`span`,{"aria-hidden":`true`},`$`,-1),K(`code`,null,V(dr)),K(`button`,{type:`button`,onClick:r[0]||=e=>T(dr,`install`)},V(x.value===`install`?`Copied!`:`Copy`),1)]),C.value===`install`?(A(),G(`p`,Bn,V(b.value),1)):a(``,!0),K(`p`,Vn,V(b.value),1)]),K(`figure`,Hn,[r[16]||=K(`figcaption`,{id:`demo-caption`,class:`map-header`},[K(`span`,null,[K(`span`,{class:`status-dot`}),s(` LIVE DEMO`)]),K(`span`,null,`LONDON, UK`)],-1),K(`div`,Un,[S(L(z),{id:cr,center:i.value,"onUpdate:center":r[1]||=e=>i.value=e,zoom:o.value,"onUpdate:zoom":r[2]||=e=>o.value=e,options:c,class:`live-map`,role:`region`,"aria-label":`Interactive London map`},{default:B(()=>[S(L(U),{"url-template":ur,options:u,onAdd:_}),m.value?(A(),E(L(R),{key:0,latlngs:d,options:{color:`#176447`,weight:5,dashArray:`8 9`}})):a(``,!0),(A(),G(O,null,n(f,e=>S(L(M),{id:e.id,key:e.id,position:e.point,options:{icon:L(p),title:e.name}},{default:B(()=>[S(L(F),{options:{content:e.name}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`])),64))]),_:1},8,[`center`,`zoom`]),h.value?(A(),G(`p`,Wn,` Some map tiles are unavailable. The route and markers still work. `)):a(``,!0)]),K(`div`,Gn,[K(`button`,{type:`button`,class:`route-toggle`,"aria-pressed":m.value,onClick:r[3]||=e=>m.value=!m.value},[...r[13]||=[K(`span`,{"aria-hidden":`true`},null,-1),s(` Walking route `,-1)]],8,Kn),K(`button`,{type:`button`,class:`reset-map`,onClick:v},[...r[14]||=[s(` Reset view `,-1),K(`span`,{"aria-hidden":`true`},`↺`,-1)]])]),K(`p`,qn,[r[15]||=K(`span`,{"aria-hidden":`true`},`⌖`,-1),s(` `+V(g.value),1)])])]),K(`section`,Jn,[K(`div`,Yn,[r[19]||=K(`p`,{class:`eyebrow section-index`},`01 / COMPONENTS`,-1),K(`div`,{class:`section-heading`},[r[18]||=K(`h2`,{id:`components-title`},`The pieces of your map.`,-1),K(`a`,{class:`text-link`,href:t},[...r[17]||=[s(`Full component reference `,-1),K(`span`,{"aria-hidden":`true`},`↗`,-1)]])]),K(`div`,Xn,[(A(),G(O,null,n(y,e=>K(`article`,{key:e.number,class:`feature-card`},[K(`div`,Zn,[(A(),G(`svg`,Qn,[e.icon===`layers`?(A(),G(`path`,$n)):e.icon===`route`?(A(),G(`path`,er)):(A(),G(`path`,tr))])),K(`span`,null,V(e.number),1)]),K(`h3`,null,V(e.title),1),K(`p`,null,V(e.description),1),K(`ul`,nr,[(A(!0),G(O,null,n(e.components,e=>(A(),G(`li`,{key:e},V(e),1))),128))])])),64))])])]),S(Fn),K(`section`,rr,[K(`div`,null,[r[21]||=l(`<p class="eyebrow section-index">03 / QUICK START</p><h2 id="quickstart-title">Put your first<br>pin on the map.</h2><ol class="steps"><li> Install <code>vueleaflet</code>, <code>vue</code>, and <code>leaflet</code>. </li><li> Import Leaflet’s stylesheet and give <code>LMap</code> a height. </li><li>Add a tile layer and a marker inside the map.</li></ol>`,3),K(`a`,{class:`text-link`,href:`${$}/blob/next/README.md`},[...r[20]||=[s(`Read the full guide `,-1),K(`span`,{"aria-hidden":`true`},`↗`,-1)]],8,ir)]),K(`div`,ar,[K(`div`,or,[r[22]||=K(`span`,null,`MapExample.vue`,-1),K(`button`,{type:`button`,onClick:r[4]||=e=>T(fr,`example`)},V(w.value),1)]),K(`pre`,{tabindex:`0`,"aria-label":`Vue map example`},[K(`code`,null,V(fr))]),C.value===`example`?(A(),G(`p`,sr,V(b.value),1)):a(``,!0)])])]),K(`footer`,{class:`site-footer`},[K(`div`,{class:`shell footer-inner`},[r[25]||=K(`a`,{class:`wordmark`,href:`#top`},[K(`img`,{src:`/mark.svg`,alt:``,width:`26`,height:`26`}),s(`vueleaflet`),K(`span`,null,`.`)],-1),r[26]||=K(`p`,null,`Open source under the MIT license.`,-1),K(`nav`,{"aria-label":`Project links`},[K(`a`,{href:$},`GitHub ↗`),r[23]||=K(`a`,{href:`https://www.npmjs.com/package/vueleaflet`},`npm ↗`,-1),r[24]||=K(`a`,{href:`https://leafletjs.com/`},`Leaflet ↗`,-1)])])])],64))}})).mount(`#app`);