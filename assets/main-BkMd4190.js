import{$ as e,Fn as t,Hn as n,Jt as r,M as i,N as a,R as o,Rn as s,Sn as c,Sr as l,Yt as u,Z as d,_ as f,a as p,at as m,b as h,bn as g,c as _,d as v,et as y,f as b,g as x,h as S,i as C,in as w,it as T,l as E,m as D,n as O,nt as k,o as A,on as j,ot as M,p as N,r as P,s as F,t as I,tt as L,u as R,ut as z,v as ee,xn as B,xr as V,y as te,yn as H}from"./src-BsONInQX.js";var U=l(te(),1),ne={class:`demo-controls`},re={class:`demo-buttons`,role:`group`,"aria-label":`Select a zone`},ie=[`aria-pressed`,`onClick`],ae={"aria-live":`polite`},oe=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,se=z({__name:`GeoJsonZones`,setup(r){let i=[{id:`west-end`,name:`West End`,sites:12,color:`#126a57`},{id:`south-bank`,name:`South Bank`,sites:8,color:`#a54418`},{id:`city`,name:`City of London`,sites:16,color:`#5144a0`}],a=[[[-.155,51.505],[-.126,51.508],[-.123,51.52],[-.149,51.523],[-.155,51.505]],[[-.127,51.497],[-.097,51.499],[-.099,51.507],[-.109,51.507],[-.126,51.502],[-.127,51.497]],[[-.111,51.511],[-.083,51.507],[-.074,51.518],[-.1,51.524],[-.111,51.511]]],s={type:`FeatureCollection`,features:i.map((e,t)=>({type:`Feature`,id:e.id,properties:e,geometry:{type:`Polygon`,coordinates:[a[t]]}}))},c={center:[51.5105,-.116],zoom:12,scrollWheelZoom:!1},l=t(i[0]),d=new Map;function f(e){d.get(l.value.id)?.setStyle({fillOpacity:.22,weight:2}),l.value=e,d.get(e.id)?.setStyle({fillOpacity:.49,weight:3})}let p={style:e=>({color:e?.properties.color,fillOpacity:e?.id===l.value.id?.49:.22,weight:e?.id===l.value.id?3:2}),onEachFeature(e,t){let n=e.properties,r=t;d.set(n.id,r),r.bindTooltip(n.name,{sticky:!0}),r.on(`mouseover`,()=>r.setStyle({fillOpacity:.6})),r.on(`mouseout`,()=>r.setStyle({fillOpacity:l.value.id===n.id?.49:.22})),r.on(`click`,()=>f(n))}};return(t,r)=>(u(),k(o,null,[M(n(x),{id:`geojson-example`,options:c,style:{height:`350px`},role:`region`,"aria-label":`London GeoJSON planning zones`},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:oe}},null,8,[`options`]),M(n(P),{geojson:s,options:p})]),_:1}),e(`div`,ne,[e(`div`,re,[(u(),k(o,null,w(i,t=>e(`button`,{key:t.id,type:`button`,"aria-pressed":l.value.id===t.id,onClick:e=>f(t)},V(t.name),9,ie)),64))]),e(`p`,ae,[e(`strong`,null,V(l.value.name),1),m(` · `+V(l.value.sites)+` sample sites `,1)]),r[0]||=e(`small`,null,`Illustrative planning zones, not official boundaries.`,-1)])],64))}}),ce=`<script setup lang="ts">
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

const options: GeoJSONOptions<(typeof areas)[number]> = {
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
    path.on('mouseover', () => path.setStyle({ fillOpacity: 0.6 }));
    path.on('mouseout', () =>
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
`,le={class:`demo-controls`},W={class:`demo-range`,for:`delivery-radius`},ue=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,de=z({__name:`DeliveryRadius`,setup(r){let i=[51.506,-.111],s={center:i,zoom:13,scrollWheelZoom:!1},l=t(i),f=t(850),p=d(()=>({radius:f.value,color:`#19644b`,weight:3,fillOpacity:.23,interactive:!1})),h={draggable:!0,title:`Drag the shop pin`,alt:`Shop location`};function g(e){let{lat:t,lng:n}=e.target.getLatLng();l.value=[t,n]}function _(e){`latlng`in e&&(l.value=[e.latlng.lat,e.latlng.lng])}function v(){l.value=i,f.value=850}return(t,r)=>(u(),k(o,null,[M(n(x),{id:`delivery-example`,options:s,style:{height:`350px`},role:`region`,"aria-label":`Shop delivery radius map`,onClick:_},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:ue}},null,8,[`options`]),M(n(R),{latlng:l.value,options:p.value},null,8,[`latlng`,`options`]),M(n(D),{id:`delivery-shop`,position:l.value,options:h,onDragend:g},null,8,[`position`])]),_:1}),e(`div`,le,[e(`label`,W,[e(`span`,null,[r[1]||=m(`Delivery radius `,-1),e(`output`,null,V(f.value)+` m`,1)]),c(e(`input`,{id:`delivery-radius`,"onUpdate:modelValue":r[0]||=e=>f.value=e,type:`range`,min:`200`,max:`1800`,step:`50`},null,512),[[a,f.value,void 0,{number:!0}]])]),e(`div`,{class:`demo-buttons`},[e(`button`,{type:`button`,onClick:v},`Reset shop and radius`)]),r[2]||=e(`small`,null,`Drag the pin or click the map to move the shop. The circle shows straight-line distance, not driving distance.`,-1)])],64))}}),fe=`<script setup lang="ts">
import type {
  LeafletMouseEvent,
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

function moveFromMap(event: LeafletMouseEvent | MouseEvent) {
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
`,pe={class:`demo-controls`},me={class:`demo-range`,for:`history-opacity`},he=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,ge=z({__name:`HistoricalOverlay`,setup(r){let i={center:[51.5085,-.111],zoom:13,scrollWheelZoom:!1},l=[[51.497,-.134],[51.52,-.088]],d=t(65),f={opacity:d.value/100,alt:`Illustrative historical-style London map`},p=s();function h(e){p.value=e.target,p.value.setOpacity(d.value/100)}return H(d,e=>p.value?.setOpacity(e/100)),(t,r)=>(u(),k(o,null,[M(n(x),{id:`history-example`,options:i,style:{height:`350px`},role:`region`,"aria-label":`Illustrated historical map over modern London`},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:he}},null,8,[`options`]),M(n(O),{url:`/london-sketch.svg`,bounds:l,options:f,onAdd:h,onRemove:r[0]||=e=>p.value=void 0}),M(n(C),{position:`topright`},{default:B(()=>[e(`button`,{type:`button`,class:`demo-map-button`,onClick:r[1]||=e=>d.value=0},` Modern map only `)]),_:1})]),_:1}),e(`div`,pe,[e(`label`,me,[e(`span`,null,[r[3]||=m(`Overlay opacity `,-1),e(`output`,null,V(d.value)+`%`,1)]),c(e(`input`,{id:`history-opacity`,"onUpdate:modelValue":r[2]||=e=>d.value=e,type:`range`,min:`0`,max:`100`,step:`5`},null,512),[[a,d.value,void 0,{number:!0}]])]),r[4]||=e(`small`,null,`The overlay is a schematic drawing made for this demo, not an archival map.`,-1)])],64))}}),_e=`<script setup lang="ts">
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
`,ve={class:`demo-controls`},ye={class:`demo-filters`},be=[`value`],xe=[`disabled`],Se={"aria-live":`polite`},Ce=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,we=z({__name:`CoffeeMap`,setup(r){let a=[{id:`wifi`,label:`Wi-Fi`},{id:`outdoor`,label:`Outdoor seating`}],s=[{id:`market`,name:`Market Street Coffee`,point:[47.6095,-122.3415],amenities:[`wifi`,`outdoor`]},{id:`pine`,name:`Pine & Press`,point:[47.613,-122.3374],amenities:[`wifi`]},{id:`harbor`,name:`Harbor Roasters`,point:[47.6063,-122.3398],amenities:[`outdoor`]},{id:`union`,name:`Union Espresso`,point:[47.6091,-122.3307],amenities:[`wifi`]},{id:`garden`,name:`Garden Cup`,point:[47.615,-122.3339],amenities:[`outdoor`,`wifi`]},{id:`corner`,name:`Corner Kettle`,point:[47.604,-122.3327],amenities:[]}],l={center:[47.6095,-122.336],zoom:14,scrollWheelZoom:!1},f=t([]),p=d(()=>s.filter(e=>f.value.every(t=>e.amenities.includes(t)))),h=s.length;function g(e){let t=document.createElement(`div`),n=document.createElement(`strong`);n.textContent=e.name;let r=a.filter(({id:t})=>e.amenities.includes(t)).map(({label:e})=>e);return t.append(n,document.createElement(`br`),r.join(` · `)||`No listed amenities`),t}return(t,r)=>(u(),k(o,null,[M(n(x),{id:`coffee-example`,options:l,style:{height:`350px`},role:`region`,"aria-label":`Coffee shop map of Seattle`},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ce}},null,8,[`options`]),M(n(S),null,{default:B(()=>[(u(!0),k(o,null,w(p.value,e=>(u(),y(n(D),{id:e.id,key:e.id,position:e.point,options:{title:e.name,alt:e.name}},{default:B(()=>[M(n(v),{options:{content:g(e)}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1})]),_:1}),e(`div`,ve,[e(`fieldset`,ye,[r[2]||=e(`legend`,null,`Filter by amenities`,-1),(u(),k(o,null,w(a,t=>e(`label`,{key:t.id},[c(e(`input`,{"onUpdate:modelValue":r[0]||=e=>f.value=e,type:`checkbox`,value:t.id},null,8,be),[[i,f.value]]),m(` `+V(t.label),1)])),64)),e(`button`,{type:`button`,disabled:!f.value.length,onClick:r[1]||=e=>f.value=[]},` Clear filters `,8,xe)]),e(`p`,Se,[e(`strong`,null,V(p.value.length),1),m(` of `+V(n(h))+` sample cafés shown `,1)]),r[3]||=e(`small`,null,`Click a pin to see the café’s amenities. Names and locations are fictional.`,-1)])],64))}}),Te=`<script setup lang="ts">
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
`,Ee=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,De=z({__name:`CampusGuide`,setup(t){let r={center:[51.7585,-1.2605],zoom:16,scrollWheelZoom:!1},i=[[51.75914,-1.26275],[51.7592,-1.25857],[51.75746,-1.25842],[51.75738,-1.26258]];function a(e,t,[n,r],i){let a=document.createElement(`div`),o=document.createElement(`strong`);return o.textContent=e,a.append(o,document.createElement(`br`),t),U.default.rectangle([[n-18e-5,r-3e-4],[n+18e-5,r+3e-4]],{color:i,weight:2,fillOpacity:.45}).bindPopup(a)}let s=U.default.layerGroup([a(`Alder Hall`,`Teaching · lecture rooms`,[51.7587,-1.2618],`#175f46`),a(`Fern Studio`,`Teaching · design workshops`,[51.75805,-1.26065],`#175f46`)]),c=U.default.layerGroup([a(`Orchard Café`,`Dining · coffee and snacks`,[51.75853,-1.26005],`#98500f`),a(`Common Table`,`Dining · food hall`,[51.75783,-1.26156],`#98500f`)]),l={Teaching:s,Dining:c,Parking:U.default.layerGroup([a(`North Lot`,`Parking · visitor bays`,[51.75892,-1.2593],`#4e4aa2`),a(`South Lot`,`Parking · accessible bays`,[51.75772,-1.25925],`#4e4aa2`)])},d=!1;function f(e){d||(d=!0,e.target.addLayer(s).addLayer(c))}return(t,a)=>(u(),k(o,null,[M(n(x),{id:`campus-example`,options:r,style:{height:`350px`},role:`region`,"aria-label":`Fictional campus map with a layer switcher`,onLayeradd:f},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ee}},null,8,[`options`]),M(n(E),{latlngs:i,options:{color:`#253b32`,weight:2,dashArray:`5 7`,fill:!1,interactive:!1}}),M(n(A),{overlays:l,options:{collapsed:!1}})]),_:1}),a[0]||=e(`div`,{class:`demo-controls`},[e(`p`,null,` Use the map’s checkboxes to show or hide teaching, dining, and parking. Click a footprint to see what it represents. `),e(`ul`,{class:`component-tags`,"aria-label":`Layer colors`},[e(`li`,null,`Green · Teaching`),e(`li`,null,`Amber · Dining`),e(`li`,null,`Purple · Parking`)]),e(`small`,null,`This sample campus and its buildings are fictional.`)],-1)],64))}}),Oe=`<script setup lang="ts">
import L, {
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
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
  return L.rectangle(
    [
      [lat - 0.00018, lng - 0.0003],
      [lat + 0.00018, lng + 0.0003],
    ],
    { color, weight: 2, fillOpacity: 0.45 }
  ).bindPopup(content);
}

// The Vue layer control accepts ordinary Leaflet layers and layer groups.
const teaching = L.layerGroup([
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
const dining = L.layerGroup([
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
const parking = L.layerGroup([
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
  const map = event.target as L.Map;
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
`,ke={class:`demo-controls`},Ae={class:`demo-buttons`,role:`group`,"aria-label":`Compare routes`},je=[`aria-pressed`,`onClick`],Me={"aria-live":`polite`},Ne=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,Pe=z({__name:`TrailComparison`,setup(r){let i={center:[54.579,-3.131],zoom:12,scrollWheelZoom:!1},a=[[54.5961,-3.1388],[54.5934,-3.1358],[54.5892,-3.1332],[54.5852,-3.1305],[54.5814,-3.1307],[54.5772,-3.1325]],s=[...a,[54.5734,-3.1303],[54.5691,-3.1263],[54.5659,-3.1227],[54.5629,-3.1162]],c=[{id:`shore`,name:`Lakeside walk`,color:`#176447`,points:a,stops:[{label:`Start · Keswick`,index:0},{label:`Finish · Lakeside viewpoint`,index:a.length-1}]},{id:`woodland`,name:`Woodland extension`,color:`#5144a0`,points:s,stops:[{label:`Start · Keswick`,index:0},{label:`Waypoint · Lakeside viewpoint`,index:a.length-1},{label:`Finish · Woodland viewpoint`,index:s.length-1}]}],l=t(c[0]);function d(e){return`${(e.slice(1).reduce((t,n,r)=>t+U.default.latLng(e[r]).distanceTo(U.default.latLng(n)),0)/1e3).toFixed(1)} km`}return(t,r)=>(u(),k(o,null,[M(n(x),{id:`trails-example`,options:i,style:{height:`350px`},role:`region`,"aria-label":`Compare two example trails near Derwentwater`},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ne}},null,8,[`options`]),M(n(_),{latlngs:l.value.points,options:{color:l.value.color,weight:5}},null,8,[`latlngs`,`options`]),(u(!0),k(o,null,w(l.value.stops,e=>(u(),y(n(D),{id:`${l.value.id}-${e.index}`,key:`${l.value.id}-${e.index}`,position:l.value.points[e.index],options:{title:e.label,alt:e.label}},{default:B(()=>[M(n(N),{options:{content:e.label,direction:`top`}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128)),M(n(p),{options:{imperial:!1}})]),_:1}),e(`div`,ke,[e(`div`,Ae,[(u(),k(o,null,w(c,t=>e(`button`,{key:t.id,type:`button`,"aria-pressed":t.id===l.value.id,onClick:e=>l.value=t},V(t.name)+` · `+V(d(t.points)),9,je)),64))]),e(`p`,Me,[e(`strong`,null,V(l.value.name),1),m(` · `+V(d(l.value.points))+` · `+V(l.value.stops.length)+` marked stops `,1)]),r[0]||=e(`small`,null,`Hover or focus a pin to view its label. Distances follow the sample lines; these are not navigation routes.`,-1)])],64))}}),Fe=`<script setup lang="ts">
import L, { type LatLngTuple, type MapOptions } from 'leaflet';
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
        total + L.latLng(points[index]).distanceTo(L.latLng(point)),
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
`,Ie={class:`demo-controls`},Le={class:`demo-buttons`},Re={class:`demo-range`,for:`bus-time`},ze={"aria-hidden":`true`},Be=[`value`],G=60,Ve=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,He=z({__name:`BusPlayback`,setup(i){let a=[{name:`Van Ness`,point:[37.7751,-122.4193]},{name:`Civic Center`,point:[37.7792,-122.4137]},{name:`Powell Street`,point:[37.7841,-122.4077]},{name:`Montgomery Street`,point:[37.7891,-122.4011]},{name:`Embarcadero`,point:[37.7929,-122.3968]}],s=a.map(e=>e.point),c=[{id:`bus-12`,name:`Bus 12`,offset:0},{id:`bus-27`,name:`Bus 27`,offset:18}],l=G/(a.length-1),f={center:[37.784,-122.408],zoom:13,scrollWheelZoom:!1},p=t(0),h=t(!1),S=0,C,T=d(()=>c.map(e=>{let t=Math.min((p.value+e.offset)/l,a.length-1),n=Math.min(Math.floor(t),a.length-2),r=t-n,[i,o]=[a[n].point,a[n+1].point],s=[i[0]+(o[0]-i[0])*r,i[1]+(o[1]-i[1])*r],c=t<a.length-1?`Next stop: ${a[n+1].name}`:`At the terminus`;return{...e,position:s,status:c}})),E=new Map(c.map(e=>[e.id,document.createElement(`div`)]));g(()=>{for(let e of T.value){let t=E.get(e.id),n=`${e.name} · ${e.status}`;t.textContent!==n&&(t.textContent=n)}});function O(e){return E.get(e)}function A(e){p.value=Math.min(G,p.value+(e-(C??e))*.004),C=e,p.value<G?S=requestAnimationFrame(A):j()}function j(){cancelAnimationFrame(S),C=void 0,h.value=!1}function N(){if(h.value)return j();p.value===G&&(p.value=0),h.value=!0,S=requestAnimationFrame(A)}function P(e){j(),p.value=e.target.valueAsNumber}return r(j),(t,r)=>(u(),k(o,null,[M(n(x),{id:`bus-example`,options:f,style:{height:`350px`},role:`region`,"aria-label":`Simulated bus movement along Market Street`},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:Ve}},null,8,[`options`]),M(n(_),{latlngs:n(s),options:{color:`#176447`,weight:5,opacity:.8}},null,8,[`latlngs`]),(u(!0),k(o,null,w(T.value,e=>(u(),y(n(D),{key:e.id,id:e.id,position:e.position,options:{title:e.name,alt:e.name}},{default:B(()=>[M(n(v),{options:{content:O(e.id)}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`]))),128))]),_:1}),e(`div`,Ie,[e(`div`,Le,[e(`button`,{type:`button`,onClick:N},V(h.value?`Pause`:`Play`),1)]),e(`label`,Re,[e(`span`,null,[r[0]||=m(`Simulation time `,-1),e(`span`,ze,V(Math.floor(p.value))+` / `+V(G)+` s`,1)]),e(`input`,{id:`bus-time`,type:`range`,min:`0`,max:G,value:Math.floor(p.value),onInput:P},null,40,Be)]),r[1]||=e(`small`,null,`Two buses follow a sample corridor at 4× speed. Click a bus for its next stop. No live transit data is used.`,-1)])],64))}}),Ue=`<script setup lang="ts">
import type { LatLngTuple, MapOptions } from 'leaflet';
import { computed, onBeforeUnmount, ref, watchEffect } from 'vue';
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
  { id: 'bus-12', name: 'Bus 12', offset: 0 },
  { id: 'bus-27', name: 'Bus 27', offset: 18 },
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
    return { ...vehicle, position, status };
  })
);

// Keep the same DOM node so a popup can update while it is already open.
const popupNodes = new Map(
  vehicles.map((vehicle) => [vehicle.id, document.createElement('div')])
);
watchEffect(() => {
  for (const bus of buses.value) {
    const node = popupNodes.get(bus.id)!;
    const caption = \`\${bus.name} · \${bus.status}\`;
    if (node.textContent !== caption) node.textContent = caption;
  }
});

function popupContent(id: string) {
  return popupNodes.get(id);
}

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
      :options="{ title: bus.name, alt: bus.name }"
    >
      <LPopup :options="{ content: popupContent(bus.id) }" />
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
`,We={class:`demo-controls`},Ge={class:`demo-buttons`,role:`group`,"aria-label":`Museum floors`},Ke=[`aria-pressed`,`onClick`],qe={class:`demo-buttons`,role:`group`,"aria-label":`Rooms on this floor`},Je=[`aria-pressed`,`onClick`],Ye={"aria-live":`polite`},K=440,q=240,Xe=76,Ze=z({__name:`IndoorGuide`,setup(r){let i=[{name:`Ground floor`,rooms:[{name:`Welcome desk`,description:`Tickets, information and accessible entry.`,x:18,y:22,width:130},{name:`Main gallery`,description:`Start here for the museum highlights.`,x:164,y:22,width:258},{name:`Museum shop`,description:`Books, prints and gifts.`,x:18,y:142,width:168},{name:`Courtyard café`,description:`Seating and refreshments beside the courtyard.`,x:202,y:142,width:220}]},{name:`First floor`,rooms:[{name:`Design gallery`,description:`Furniture, posters and industrial design.`,x:18,y:22,width:235},{name:`Reading room`,description:`A quiet room for the museum’s reference collection.`,x:269,y:22,width:153},{name:`Workshop`,description:`Hands-on sessions and school visits.`,x:18,y:142,width:210},{name:`Print archive`,description:`Rotating selections from the print collection.`,x:244,y:142,width:178}]}],a=[[0,0],[q,K]],s={crs:U.default.CRS.Simple,center:[q/2,K/2],zoom:-1,minZoom:-3,maxZoom:2,zoomSnap:.25,zoomDelta:.5,scrollWheelZoom:!1,attributionControl:!1},c=U.default.divIcon({className:``,iconSize:[16,16],iconAnchor:[8,8],popupAnchor:[0,-8],html:`<span aria-hidden="true" style="display:block;width:16px;height:16px;background:#176447;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #176447"></span>`}),l=t(0),f=d(()=>i[l.value]),p=t(0),h=d(()=>f.value.rooms[p.value]),g=d(()=>{let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`);t.setAttribute(`viewBox`,`0 0 ${K} ${q}`),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,`${f.value.name} museum floor plan`);function n(n,r,i,a,o,s){let c=document.createElementNS(e,`rect`);for(let[e,t]of Object.entries({x:n,y:r,width:i,height:a,fill:o,stroke:s,"stroke-width":2,rx:3}))c.setAttribute(e,String(t));t.append(c)}n(1,1,438,238,l.value===0?`#fbf4e0`:`#e8edf9`,`#425a50`);for(let r of f.value.rooms){n(r.x,r.y,r.width,Xe,`#f8fcf6`,`#8b9f93`);let i=document.createElementNS(e,`text`);i.setAttribute(`x`,String(r.x+r.width/2)),i.setAttribute(`y`,String(r.y+27)),i.setAttribute(`text-anchor`,`middle`),i.setAttribute(`font-family`,`system-ui, sans-serif`),i.setAttribute(`font-size`,`14`),i.setAttribute(`fill`,`#20352e`),i.textContent=r.name,t.append(i)}return t});function _(e){return[q-(e.y+50),e.x+e.width/2]}function b(e){l.value=e,p.value=0}let S=!1;function C(e){if(S)return;S=!0;let t=e.target,n=()=>t.fitBounds(a,{padding:[20,20],maxZoom:0,animate:!1});n(),t.on(`resize`,n),t.once(`unload`,()=>t.off(`resize`,n))}return(t,r)=>(u(),k(o,null,[M(n(x),{id:`indoor-example`,options:s,style:{height:`350px`},role:`region`,"aria-label":`Indoor map of a fictional museum`,onLayeradd:C},{default:B(()=>[(u(),y(n(I),{key:l.value,svg:g.value,bounds:a},null,8,[`svg`])),(u(!0),k(o,null,w(f.value.rooms,(e,t)=>(u(),y(n(D),{key:`${l.value}-${t}`,id:`museum-room-${l.value}-${t}`,position:_(e),options:{icon:n(c),title:e.name},onClick:e=>p.value=t},{default:B(()=>[M(n(v),{options:{content:e.description}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`,`onClick`]))),128))]),_:1}),e(`div`,We,[e(`div`,Ge,[(u(),k(o,null,w(i,(t,n)=>e(`button`,{key:t.name,type:`button`,"aria-pressed":l.value===n,onClick:e=>b(n)},V(t.name),9,Ke)),64))]),e(`div`,qe,[(u(!0),k(o,null,w(f.value.rooms,(e,t)=>(u(),k(`button`,{key:e.name,type:`button`,"aria-pressed":p.value===t,onClick:e=>p.value=t},V(e.name),9,Je))),128))]),e(`p`,Ye,[e(`strong`,null,V(h.value.name),1),m(` · `+V(h.value.description),1)]),r[0]||=e(`small`,null,`The floor plans are drawn as SVG. This demo uses local building coordinates, not map tiles.`,-1)])],64))}}),Qe=`<script setup lang="ts">
import L, {
  type LatLngBoundsExpression,
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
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
  crs: L.CRS.Simple,
  center: [height / 2, width / 2],
  zoom: -1,
  minZoom: -3,
  maxZoom: 2,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  scrollWheelZoom: false,
  attributionControl: false,
};
const icon = L.divIcon({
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
  const map = event.target as L.Map;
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
`,$e={class:`demo-controls`},et={class:`demo-buttons`},tt={"aria-live":`polite`},nt={key:0,class:`demo-export`},rt=[`value`],it={role:`status`},at=`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,ot=z({__name:`BoundsExport`,setup(r){let i={center:[51.508,-.11],zoom:13,minZoom:11,maxBounds:[[51.43,-.28],[51.62,.04]],maxBoundsViscosity:1,scrollWheelZoom:!1,doubleClickZoom:!1},a=t(),s=t(),c=t(),l=t(``),f=d(()=>{if(!a.value||!s.value)return;let[e,t]=[a.value,s.value],n=Math.min(e[0],t[0]),r=Math.max(e[0],t[0]),i=Math.min(e[1],t[1]),o=Math.max(e[1],t[1]);if(n!==r&&i!==o)return[[n,i],[r,o]]}),p=d(()=>{if(!f.value)return``;let[[e,t],[n,r]]=f.value;return JSON.stringify({type:`Feature`,properties:{},geometry:{type:`Polygon`,coordinates:[[[t,e],[r,e],[r,n],[t,n],[t,e]]]}},null,2)});H(p,()=>{l.value=``});function m(e,t){return[Number(e.toFixed(6)),Number(t.toFixed(6))]}function h(e){if(!(`latlng`in e))return;let t=m(e.latlng.lat,e.latlng.lng);!a.value||s.value?(a.value=t,s.value=void 0):s.value=t}function g(e,t){let{lat:n,lng:r}=t.target.getLatLng();(e===`first`?a:s).value=m(n,r)}function _(){a.value=s.value=void 0}function v(){a.value=[51.502,-.121],s.value=[51.514,-.099]}async function S(){let e=p.value;if(e)try{await navigator.clipboard.writeText(e),p.value===e&&(l.value=`GeoJSON copied.`)}catch{if(p.value!==e)return;c.value?.focus(),c.value?.select(),l.value=`Clipboard unavailable. The GeoJSON is selected for manual copying.`}}return(t,r)=>(u(),k(o,null,[M(n(x),{id:`selection-example`,options:i,style:{height:`350px`},role:`region`,"aria-label":`Draw a rectangle on a London map`,onClick:h},{default:B(()=>[M(n(b),{"url-template":`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,options:{attribution:at}},null,8,[`options`]),f.value?(u(),y(n(F),{key:0,"lat-lng-bounds":f.value,options:{color:`#176447`,weight:3,fillOpacity:.2,interactive:!1}},null,8,[`lat-lng-bounds`])):L(``,!0),a.value?(u(),y(n(D),{key:1,id:`selection-first`,position:a.value,options:{draggable:!0,title:`Drag corner A`},onDragend:r[0]||=e=>g(`first`,e)},null,8,[`position`])):L(``,!0),s.value?(u(),y(n(D),{key:2,id:`selection-second`,position:s.value,options:{draggable:!0,title:`Drag corner B`},onDragend:r[1]||=e=>g(`second`,e)},null,8,[`position`])):L(``,!0)]),_:1}),e(`div`,$e,[e(`div`,et,[e(`button`,{type:`button`,onClick:v},`Use sample bounds`),a.value?(u(),k(`button`,{key:0,type:`button`,onClick:_},`Clear selection`)):L(``,!0),p.value?(u(),k(`button`,{key:1,type:`button`,onClick:S},` Copy GeoJSON `)):L(``,!0)]),e(`p`,tt,V(f.value?`Drag either pin to adjust the rectangle, or click the map to start over.`:s.value?`Drag a pin so the rectangle has both width and height.`:a.value?`Click a second corner.`:`Click two corners on the map, or use the sample bounds.`),1),p.value?(u(),k(`label`,nt,[r[2]||=e(`span`,null,`GeoJSON preview`,-1),e(`textarea`,{ref_key:`exportField`,ref:c,value:p.value,rows:`5`,readonly:``,spellcheck:`false`},null,8,rt)])):L(``,!0),e(`p`,it,V(l.value),1)])],64))}}),st=`<script setup lang="ts">
import type {
  LatLngTuple,
  LeafletMouseEvent,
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

function chooseCorner(event: LeafletMouseEvent | MouseEvent) {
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
`,ct={id:`examples`,class:`examples-section shell`,"aria-labelledby":`examples-title`},lt={class:`example-picker`,role:`group`,"aria-label":`Choose a map example`},ut=[`aria-pressed`,`onClick`],dt={"aria-hidden":`true`},ft={id:`example-preview`,class:`example-preview`,"aria-labelledby":`example-name`},pt={class:`example-intro`},mt={id:`example-name`},ht={class:`component-tags`,"aria-label":`Example components`},gt={class:`example-live`},_t={class:`code-card`},vt={class:`code-header`},yt=[`aria-label`],bt={key:0,class:`copy-error`},xt={key:0,class:`example-asset`},St={class:`sr-only`,role:`status`},Ct=z({__name:`ExampleGallery`,setup(n){let r=[{id:`zones`,label:`GeoJSON zones`,title:`Explore three London zones`,description:`Hover or select a zone to see feature styles, tooltips, and sample data from a GeoJSON collection.`,components:[`LGeojson`,`LTileLayer`],view:se,source:ce,file:`GeoJsonZones.vue`},{id:`delivery`,label:`Delivery radius`,title:`Draw a shop’s delivery radius`,description:`Move a shop pin and adjust the radius to see a circle react to Vue state.`,components:[`LMarker`,`LCircle`],view:de,source:fe,file:`DeliveryRadius.vue`},{id:`history`,label:`Historical overlay`,title:`Compare two views of London`,description:`Blend a historical-style illustration with today’s basemap, or hide the overlay using a custom Leaflet control.`,components:[`LImageOverlay`,`LControl`],view:ge,source:_e,file:`HistoricalOverlay.vue`},{id:`coffee`,label:`Coffee map`,title:`Find a café with the right amenities`,description:`Filter a group of Seattle café pins by Wi-Fi and outdoor seating, then open a pin to see its amenities.`,components:[`LLayerGroup`,`LMarker`,`LPopup`],view:we,source:Te,file:`CoffeeMap.vue`},{id:`campus`,label:`Campus guide`,title:`Explore a campus one layer at a time`,description:`Switch teaching, dining, and parking on independently with Leaflet’s layer control.`,components:[`LControlLayers`,`LPolygon`],view:De,source:Oe,file:`CampusGuide.vue`},{id:`trails`,label:`Trail comparison`,title:`Compare a lakeside walk and a longer trail`,description:`Switch routes to compare their distances and explore labeled stops along each line.`,components:[`LPolyline`,`LTooltip`,`LControlScale`],view:Pe,source:Fe,file:`TrailComparison.vue`},{id:`bus`,label:`Bus playback`,title:`Follow two buses along Market Street`,description:`Play, pause, or scrub a simulated timeline. An open vehicle popup updates as the next stop changes.`,components:[`LMarker`,`LPolyline`,`LPopup`],view:He,source:Ue,file:`BusPlayback.vue`},{id:`indoor`,label:`Indoor guide`,title:`Navigate a museum without map tiles`,description:`Switch floors and select a room on an SVG plan using the building’s own coordinate system.`,components:[`LSVGOverlay`,`LMarker`,`CRS.Simple`],view:Ze,source:Qe,file:`IndoorGuide.vue`},{id:`bounds`,label:`Bounds export`,title:`Draw a rectangle and export GeoJSON`,description:`Choose two corners, adjust them with draggable pins, and copy the resulting polygon.`,components:[`LRectangle`,`LMarker`],view:ot,source:st,file:`BoundsExport.vue`}],i=t(0),a=d(()=>r[i.value]),s=d(()=>a.value.source.replace(`'../../src'`,`'vueleaflet'`)),c=t(``),l=t(!1);function f(e){e!==i.value&&(i.value=e,l.value=!1,c.value=``)}async function p(){let e=a.value.id;try{if(await navigator.clipboard.writeText(s.value),a.value.id!==e)return;l.value=!0,c.value=`Vue source copied.`}catch{if(a.value.id!==e)return;l.value=!1,c.value=`Clipboard unavailable. Select the source below to copy it manually.`}}return(t,n)=>(u(),k(`section`,ct,[n[2]||=e(`p`,{class:`eyebrow section-index`},`02 / EXAMPLES`,-1),n[3]||=e(`div`,{class:`section-heading`},[e(`h2`,{id:`examples-title`},`Try it on the map.`),e(`p`,null,`Nine interactive maps with Vue source you can copy.`)],-1),e(`div`,lt,[(u(),k(o,null,w(r,(t,n)=>e(`button`,{key:t.id,type:`button`,"aria-pressed":i.value===n,"aria-controls":`example-preview`,onClick:e=>f(n)},[e(`span`,dt,`0`+V(n+1),1),m(` `+V(t.label),1)],8,ut)),64))]),e(`div`,ft,[e(`div`,pt,[e(`div`,null,[e(`h3`,mt,V(a.value.title),1),e(`p`,null,V(a.value.description),1)]),e(`ul`,ht,[(u(!0),k(o,null,w(a.value.components,e=>(u(),k(`li`,{key:e},V(e),1))),128))])]),e(`div`,gt,[(u(),y(j(a.value.view),{key:a.value.id}))]),(u(),k(`details`,{key:a.value.id,class:`example-source`},[e(`summary`,null,[n[0]||=m(`View Vue source `,-1),e(`span`,null,V(a.value.file),1)]),e(`div`,_t,[e(`div`,vt,[e(`span`,null,V(a.value.file),1),e(`button`,{type:`button`,onClick:p},V(l.value?`Copied!`:`Copy code`),1)]),e(`pre`,{tabindex:`0`,"aria-label":`${a.value.file} source code`},[e(`code`,null,V(s.value),1)],8,yt),c.value&&!l.value?(u(),k(`p`,bt,V(c.value),1)):L(``,!0)]),a.value.id===`history`?(u(),k(`p`,xt,[...n[1]||=[m(` Also save `,-1),e(`a`,{href:`/london-sketch.svg`,download:``},`london-sketch.svg`,-1),m(` in your app’s `,-1),e(`code`,null,`public/`,-1),m(` directory. `,-1)]])):L(``,!0)])),e(`p`,St,V(c.value),1)]),n[4]||=T(`<aside class="vapor-callout" aria-labelledby="vapor-callout-title"><div><p class="eyebrow">EXPERIMENTAL / VUE 3.6 RC</p><h3 id="vapor-callout-title">Vue Vapor compatibility</h3><p>Try regular vueleaflet components inside a Vapor app.</p></div><a class="button secondary" href="/vapor/">Open Vapor demo <span aria-hidden="true">→</span></a></aside>`,1)]))}}),wt={id:`main`},Tt={id:`top`,class:`hero shell`,"aria-labelledby":`hero-title`},Et={class:`hero-copy`},Dt={class:`install-line`},Ot={key:0,class:`copy-error`},kt={class:`sr-only`,role:`status`},At={class:`map-card`,"aria-labelledby":`demo-caption`},jt={class:`map-viewport`},Mt={key:0,class:`tile-note`},Nt={class:`map-toolbar`},Pt=[`aria-pressed`],Ft={class:`map-coordinates`},It={id:`components`,class:`components-section`,"aria-labelledby":`components-title`},Lt={class:`shell`},Rt={class:`feature-grid`},J={class:`feature-top`},zt={viewBox:`0 0 24 24`,width:`24`,height:`24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Bt={key:0,d:`m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5`},Vt={key:1,d:`M7 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 0h9a3 3 0 1 1 0 6H8a3 3 0 0 0 0 6h9m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z`},Ht={key:2,d:`M4 7h5m4 0h7M4 12h10m4 0h2M4 17h2m4 0h10M9 5v4m5 1v4m-8 1v4`},Ut={class:`component-tags`,"aria-label":`Example components`},Wt={id:`quickstart`,class:`quickstart shell`,"aria-labelledby":`quickstart-title`},Gt=[`href`],Kt={class:`code-card`},qt={class:`code-header`},Jt={key:0,class:`copy-error`},Y=`https://github.com/brandonxiang/vueleaflet`,X=`london-demo`,Z=13,Yt=`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,Q=`npm install vueleaflet vue leaflet`,$=`<script setup lang="ts">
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
</template>`;h(z({__name:`Layout`,setup(r){let i=`${Y}/blob/next/docs/components.md`,a=[51.508,-.111],s={center:a,zoom:Z,scrollWheelZoom:!1},c={attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,maxZoom:19},l=[[51.5007,-.1246],[51.5011,-.1225],[51.502,-.1196],[51.5052,-.1166],[51.5073,-.1109],[51.508,-.1094],[51.5076,-.1055],[51.5083,-.1018],[51.5092,-.0986],[51.5109,-.0985],[51.5138,-.0984]],p=[{id:`westminster`,name:`Westminster`,point:l[0]},{id:`st-pauls`,name:`St Paul’s Cathedral`,point:l[l.length-1]}],h=U.default.divIcon({className:`demo-pin`,iconSize:[20,20],iconAnchor:[10,10],popupAnchor:[0,-10]}),g=t(!0),S=t(!1),C=t(`51.508° N / 0.111° W`);function E(e){let{lat:t,lng:n}=e.target.getCenter();C.value=`${Math.abs(t).toFixed(3)}° ${t<0?`S`:`N`} / ${Math.abs(n).toFixed(3)}° ${n<0?`W`:`E`}`}function O(e){e.target.once(`tileerror`,()=>{S.value=!0})}function A(){ee.getMap(f(X))?.setView(a,Z,{animate:!1})}let j=[{number:`01`,icon:`layers`,title:`Compose in Vue`,description:`Nest tile layers, markers, and popups like any other Vue components. Pass options through props and listen to Leaflet events in your template.`,components:[`LMap`,`LTileLayer`,`LMarker`]},{number:`02`,icon:`route`,title:`Draw on the map`,description:`Plot routes, draw boundaries, or render GeoJSON. Group related layers and update them as your application state changes.`,components:[`LPolyline`,`LPolygon`,`LGeojson`]},{number:`03`,icon:`controls`,title:`Add your own controls`,description:`Add a scale or layer switcher, or put your own Vue content inside a Leaflet control using a slot.`,components:[`LControl`,`LControlScale`,`LControlLayers`]}],N=t(``),P=t(``),F=t(``),I=d(()=>P.value===`example`?`Copied!`:`Copy code`);async function R(e,t){F.value=``;try{await navigator.clipboard.writeText(e),P.value=t,N.value=t===`example`?`Example code copied.`:`Install command copied.`}catch{P.value=``,F.value=t,N.value=`Clipboard unavailable. Select the text to copy it manually.`}}return(t,r)=>(u(),k(o,null,[r[25]||=e(`a`,{class:`skip-link`,href:`#main`},`Skip to content`,-1),e(`header`,{class:`site-header`},[e(`div`,{class:`shell header-inner`},[r[4]||=T(`<a class="wordmark" href="#top"><img src="/mark.svg" alt="" width="32" height="32">vueleaflet<span>.</span></a><nav aria-label="Main navigation"><a href="#components">Components</a><a href="#examples">Examples</a><a href="#quickstart">Quick start</a></nav>`,2),e(`a`,{class:`github-link`,href:Y},[...r[3]||=[m(`GitHub `,-1),e(`span`,{"aria-hidden":`true`},`↗`,-1)]])])]),e(`main`,wt,[e(`section`,Tt,[e(`div`,Et,[r[8]||=e(`p`,{class:`eyebrow`},[e(`span`,{class:`status-dot`}),m(` VUE 3 COMPONENTS FOR LEAFLET `)],-1),r[9]||=e(`h1`,{id:`hero-title`},[m(`Build maps`),e(`br`),m(`the `),e(`em`,null,`Vue`),m(` way.`)],-1),r[10]||=e(`p`,{class:`hero-description`},` Make interactive maps with Vue components. Compose layers, markers, and controls in your template, with Leaflet doing the work underneath. `,-1),e(`div`,{class:`actions`},[r[6]||=e(`a`,{class:`button primary`,href:`#quickstart`},[m(`Get started `),e(`span`,{"aria-hidden":`true`},`↘`)],-1),e(`a`,{class:`button secondary`,href:i},[...r[5]||=[m(`Component docs `,-1),e(`span`,{"aria-hidden":`true`},`↗`,-1)]])]),e(`div`,Dt,[r[7]||=e(`span`,{"aria-hidden":`true`},`$`,-1),e(`code`,null,V(Q)),e(`button`,{type:`button`,onClick:r[0]||=e=>R(Q,`install`)},V(P.value===`install`?`Copied!`:`Copy`),1)]),F.value===`install`?(u(),k(`p`,Ot,V(N.value),1)):L(``,!0),e(`p`,kt,V(N.value),1)]),e(`figure`,At,[r[14]||=e(`figcaption`,{id:`demo-caption`,class:`map-header`},[e(`span`,null,[e(`span`,{class:`status-dot`}),m(` LIVE DEMO`)]),e(`span`,null,`LONDON, UK`)],-1),e(`div`,jt,[M(n(x),{id:X,options:s,class:`live-map`,role:`region`,"aria-label":`Interactive London map`,onMoveend:E},{default:B(()=>[M(n(b),{"url-template":Yt,options:c,onAdd:O}),g.value?(u(),y(n(_),{key:0,latlngs:l,options:{color:`#176447`,weight:5,dashArray:`8 9`}})):L(``,!0),(u(),k(o,null,w(p,e=>M(n(D),{id:e.id,key:e.id,position:e.point,options:{icon:n(h),title:e.name}},{default:B(()=>[M(n(v),{options:{content:e.name}},null,8,[`options`])]),_:2},1032,[`id`,`position`,`options`])),64))]),_:1}),S.value?(u(),k(`p`,Mt,` Some map tiles are unavailable. The route and markers still work. `)):L(``,!0)]),e(`div`,Nt,[e(`button`,{type:`button`,class:`route-toggle`,"aria-pressed":g.value,onClick:r[1]||=e=>g.value=!g.value},[...r[11]||=[e(`span`,{"aria-hidden":`true`},null,-1),m(` Walking route `,-1)]],8,Pt),e(`button`,{type:`button`,class:`reset-map`,onClick:A},[...r[12]||=[m(` Reset view `,-1),e(`span`,{"aria-hidden":`true`},`↺`,-1)]])]),e(`p`,Ft,[r[13]||=e(`span`,{"aria-hidden":`true`},`⌖`,-1),m(` `+V(C.value),1)])])]),e(`section`,It,[e(`div`,Lt,[r[17]||=e(`p`,{class:`eyebrow section-index`},`01 / COMPONENTS`,-1),e(`div`,{class:`section-heading`},[r[16]||=e(`h2`,{id:`components-title`},`The pieces of your map.`,-1),e(`a`,{class:`text-link`,href:i},[...r[15]||=[m(`Full component reference `,-1),e(`span`,{"aria-hidden":`true`},`↗`,-1)]])]),e(`div`,Rt,[(u(),k(o,null,w(j,t=>e(`article`,{key:t.number,class:`feature-card`},[e(`div`,J,[(u(),k(`svg`,zt,[t.icon===`layers`?(u(),k(`path`,Bt)):t.icon===`route`?(u(),k(`path`,Vt)):(u(),k(`path`,Ht))])),e(`span`,null,V(t.number),1)]),e(`h3`,null,V(t.title),1),e(`p`,null,V(t.description),1),e(`ul`,Ut,[(u(!0),k(o,null,w(t.components,e=>(u(),k(`li`,{key:e},V(e),1))),128))])])),64))])])]),M(Ct),e(`section`,Wt,[e(`div`,null,[r[19]||=T(`<p class="eyebrow section-index">03 / QUICK START</p><h2 id="quickstart-title">Put your first<br>pin on the map.</h2><ol class="steps"><li> Install <code>vueleaflet</code>, <code>vue</code>, and <code>leaflet</code>. </li><li> Import Leaflet’s stylesheet and give <code>LMap</code> a height. </li><li>Add a tile layer and a marker inside the map.</li></ol>`,3),e(`a`,{class:`text-link`,href:`${Y}/blob/next/README.md`},[...r[18]||=[m(`Read the full guide `,-1),e(`span`,{"aria-hidden":`true`},`↗`,-1)]],8,Gt)]),e(`div`,Kt,[e(`div`,qt,[r[20]||=e(`span`,null,`MapExample.vue`,-1),e(`button`,{type:`button`,onClick:r[2]||=e=>R($,`example`)},V(I.value),1)]),e(`pre`,{tabindex:`0`,"aria-label":`Vue map example`},[e(`code`,null,V($))]),F.value===`example`?(u(),k(`p`,Jt,V(N.value),1)):L(``,!0)])])]),e(`footer`,{class:`site-footer`},[e(`div`,{class:`shell footer-inner`},[r[23]||=e(`a`,{class:`wordmark`,href:`#top`},[e(`img`,{src:`/mark.svg`,alt:``,width:`26`,height:`26`}),m(`vueleaflet`),e(`span`,null,`.`)],-1),r[24]||=e(`p`,null,`Open source under the MIT license.`,-1),e(`nav`,{"aria-label":`Project links`},[e(`a`,{href:Y},`GitHub ↗`),r[21]||=e(`a`,{href:`https://www.npmjs.com/package/vueleaflet`},`npm ↗`,-1),r[22]||=e(`a`,{href:`https://leafletjs.com/`},`Leaflet ↗`,-1)])])])],64))}})).mount(`#app`);