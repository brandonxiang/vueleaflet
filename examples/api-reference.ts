import { layerEvents, mapEvents, markerEvents } from '../src/utils/events';

type Text = [english: string, chinese: string];
type ApiProp = [
  name: string,
  type: string,
  required: boolean,
  description: Text,
];
type Component = {
  names: string[];
  description: Text;
  props?: ApiProp[];
  events?: string[];
  exposed?: Text;
  slot?: Text;
  demo?: string;
};
type Section = { id: string; title: Text; components: Component[] };

const options = (
  type: string,
  description: Text = ['Initial Leaflet options.', 'Leaflet 初始化选项。']
): ApiProp => ['options', type, false, description];
const bounds: ApiProp = [
  'bounds',
  'LatLngBoundsExpression',
  true,
  ['Reactive geographic bounds.', '可响应式更新的地理范围。'],
];
const latlng: ApiProp = [
  'latlng',
  'LatLngExpression',
  true,
  ['Reactive position.', '可响应式更新的位置。'],
];
const pathOptions = options('PolylineOptions', [
  'Style updates reactively.',
  '样式可响应式更新。',
]);
const position: ApiProp = [
  'latlng',
  'LatLngExpression',
  false,
  [
    'Reactive position for a standalone overlay. If omitted, binds to the enclosing marker.',
    '独立弹层的位置，可响应式更新；省略时绑定到外层标记。',
  ],
];
const overlaySlot: Text = [
  'Reactive content. Overrides options.content. Use slot interpolation for untrusted text; Leaflet interprets string options.content as HTML.',
  '响应式内容，优先于 options.content。Leaflet 会将字符串形式的 options.content 当作 HTML；不可信文本请通过插槽插值渲染。',
];
const childLayers: Text = [
  'Place child layers in the default slot.',
  '在默认插槽中放置子图层。',
];

export const sections: Section[] = [
  {
    id: 'map',
    title: ['Map and panes', '地图与窗格'],
    components: [
      {
        names: ['LMap'],
        description: [
          'Initialize both center and zoom using props or options. Use v-model:center and v-model:zoom to sync Vue state when the view changes. Center updates are emitted as [latitude, longitude].',
          '通过 props 或 options 初始化中心和缩放级别。使用 v-model:center 和 v-model:zoom 同步视图状态。中心更新以 [纬度, 经度] 发出。',
        ],
        props: [
          [
            'id',
            'string',
            true,
            ['Unique map element ID.', '唯一的地图元素 ID。'],
          ],
          options('MapOptions', [
            'Initial map options, including translate for Leaflet labels and crs for custom coordinate systems. Pass a CRS class, not an instance.',
            '初始化选项，包括翻译 Leaflet 标签的 translate 和自定义坐标系的 crs。CRS 应传入类，而不是实例。',
          ]),
          [
            'center',
            'LatLngExpression',
            false,
            [
              'Reactive center; takes precedence over options.center.',
              '响应式中心坐标，优先于 options.center。',
            ],
          ],
          [
            'zoom',
            'number',
            false,
            [
              'Reactive zoom; takes precedence over options.zoom.',
              '响应式缩放级别，优先于 options.zoom。',
            ],
          ],
        ],
        events: [...mapEvents, 'update:center', 'update:zoom'],
        exposed: [
          'The template ref exposes id and category ("map"), not the Leaflet map itself.',
          '模板 ref 暴露 id 和 category（"map"），而不是 Leaflet 地图实例。',
        ],
        slot: [
          'Place layers, panes, and controls inside the map.',
          '在默认插槽中放置图层、窗格和控件。',
        ],
        demo: 'view-sync',
      },
      {
        names: ['LPane'],
        description: [
          'Create a named pane to control how Leaflet layers stack. Set a layer’s options.pane to the same name.',
          '创建命名窗格来控制图层堆叠顺序。将图层的 options.pane 设为相同名称。',
        ],
        props: [
          [
            'name',
            'string',
            true,
            ['Pane name at creation.', '创建时使用的窗格名称。'],
          ],
          [
            'zIndex',
            'number',
            false,
            ['Reactive stacking order.', '可响应式更新的堆叠顺序。'],
          ],
          [
            'className',
            'string',
            false,
            [
              'Replaces the pane’s classes when non-empty.',
              '非空时会替换窗格的 CSS 类，可响应式更新。',
            ],
          ],
          [
            'style',
            'CSSProperties',
            false,
            [
              'Reactive inline styles. Omitted keys do not clear previously applied styles.',
              '可响应式更新的内联样式。省略属性不会清除此前应用的样式。',
            ],
          ],
        ],
      },
    ],
  },
  {
    id: 'groups',
    title: ['Layer containers', '图层容器'],
    components: [
      {
        names: ['LLayerGroup'],
        description: [
          'Treat multiple layers as a group. Child layers are added to the group instead of directly to the map.',
          '将多个图层组合在一起。子图层会添加到组中，而不是直接添加到地图。',
        ],
        props: [options('LayerOptions')],
        slot: childLayers,
        demo: 'coffee',
      },
      {
        names: ['LFeatureGroup'],
        description: [
          'Use Leaflet’s FeatureGroup for aggregated bounds or native event propagation. This wrapper does not forward group events to Vue listeners; listen on the child layers or use the native Leaflet layer.',
          '使用 Leaflet 的 FeatureGroup 汇总范围或传播原生事件。此组件不会将组事件转发给 Vue 监听器；请监听子图层，或使用原生 Leaflet 图层。',
        ],
        props: [options('LayerOptions')],
        slot: childLayers,
      },
    ],
  },
  {
    id: 'raster',
    title: ['Raster layers', '栅格图层'],
    components: [
      {
        names: ['LTileLayer', 'LTilelayer'],
        description: [
          'Load tiles by URL. Both names refer to the same component.',
          '通过 URL 加载瓦片。两个名称指向同一组件。',
        ],
        props: [
          [
            'urlTemplate',
            'string',
            true,
            ['Reactive tile URL template.', '可响应式更新的瓦片 URL 模板。'],
          ],
          options('TileLayerOptions', [
            'Opacity and zIndex update reactively.',
            'opacity 和 zIndex 可响应式更新。',
          ]),
        ],
        events: layerEvents,
      },
      {
        names: ['LTileLayerWMS'],
        description: [
          'Build WMS GetMap requests. In Leaflet 2, null or undefined removes a WMS parameter from the request.',
          '构建 WMS GetMap 请求。在 Leaflet 2 中，将 WMS 参数设为 null 或 undefined 可从请求中移除。',
        ],
        props: [
          [
            'baseUrl',
            'string',
            true,
            ['Reactive WMS endpoint.', '可响应式更新的 WMS 服务地址。'],
          ],
          options('WMSOptions', [
            'WMS request parameters update reactively; inherited tile-layer options are initialization-only. Pass null or undefined explicitly to clear a parameter; dropping the key alone does not clear it.',
            'WMS 请求参数可响应式更新；继承的瓦片图层选项仅在初始化时生效。清除参数时请显式传入 null 或 undefined，仅删除键不会清除旧值。',
          ]),
        ],
        events: layerEvents,
        demo: 'wms-request',
      },
    ],
  },
  {
    id: 'markers-overlays',
    title: ['Markers and overlays', '标记与覆盖物'],
    components: [
      {
        names: ['LMarker'],
        description: [
          'The marker is created when either latlng or position becomes available; latlng takes precedence. Set options.rotation in degrees or pass null to clear it. Leaflet 2’s DefaultIcon accepts a color option.',
          '提供 latlng 或 position 后创建标记；两者同时传入时以 latlng 为准。options.rotation 以度为单位，传入 null 可清除旋转。Leaflet 2 的 DefaultIcon 支持 color 选项。',
        ],
        props: [
          [
            'id',
            'string',
            true,
            [
              'Identifies the marker for nested overlays.',
              '用于关联嵌套弹层的标记 ID。',
            ],
          ],
          [
            'latlng',
            'LatLngExpression',
            false,
            ['Preferred reactive position.', '优先使用的响应式位置。'],
          ],
          [
            'position',
            'LatLngExpression',
            false,
            [
              'Reactive fallback when latlng is not set.',
              '未传入 latlng 时使用的响应式备用位置。',
            ],
          ],
          options('MarkerOptions', [
            'Icon, opacity, zIndexOffset, draggable, and rotation update reactively.',
            'icon、opacity、zIndexOffset、draggable 和 rotation 可响应式更新。',
          ]),
        ],
        events: markerEvents,
        exposed: [
          'The template ref exposes id and category ("marker"), not the Leaflet marker itself.',
          '模板 ref 暴露 id 和 category（"marker"），而不是 Leaflet 标记实例。',
        ],
        slot: ['Nest an LPopup or LTooltip.', '可嵌套 LPopup 或 LTooltip。'],
        demo: 'bus',
      },
      {
        names: ['LPopup'],
        description: [
          'Add a popup to a marker or place one at a standalone position. Listen for popupopen and popupclose on the enclosing marker, not on LPopup.',
          '为标记添加弹窗，或在指定位置独立显示弹窗。嵌套弹窗的 popupopen 和 popupclose 应在外层标记上监听，而不是在 LPopup 上。',
        ],
        props: [
          position,
          options('PopupOptions', [
            'Content updates reactively.',
            'content 可响应式更新。',
          ]),
        ],
        slot: overlaySlot,
        demo: 'view-sync',
      },
      {
        names: ['LTooltip'],
        description: [
          'Label a marker or a standalone map position. Listen for tooltipopen and tooltipclose on the enclosing marker, not on LTooltip.',
          '为标记或独立地图坐标添加提示。嵌套提示的 tooltipopen 和 tooltipclose 应在外层标记上监听，而不是在 LTooltip 上。',
        ],
        props: [
          position,
          options('TooltipOptions', [
            'Content updates reactively.',
            'content 可响应式更新。',
          ]),
        ],
        slot: overlaySlot,
        demo: 'trails',
      },
      {
        names: ['LImageOverlay'],
        description: [
          'Draw an image within map bounds.',
          '在指定地图范围内绘制图像。',
        ],
        props: [
          [
            'url',
            'string',
            true,
            ['Reactive image URL.', '可响应式更新的图像 URL。'],
          ],
          bounds,
          options('ImageOverlayOptions'),
        ],
        events: layerEvents,
        demo: 'history',
      },
      {
        names: ['LVideoOverlay'],
        description: [
          'Draw a video within map bounds.',
          '在指定地图范围内播放视频。',
        ],
        props: [
          [
            'url',
            'string | string[]',
            true,
            [
              'Initial video URL or fallback URLs. To replace the video, remount the component.',
              '初始视频 URL 或备选 URL 列表。要替换视频，请重新挂载组件。',
            ],
          ],
          bounds,
          options('VideoOverlayOptions'),
        ],
        events: layerEvents,
      },
      {
        names: ['LSVGOverlay'],
        description: [
          'Draw an SVG within map bounds. Only pass trusted SVG markup.',
          '在指定地图范围内绘制 SVG。只传入可信的 SVG 标记。',
        ],
        props: [
          [
            'svg',
            'SVGElement | string',
            true,
            [
              'Initial SVG element or SVG XML with a namespace. To replace it, remount the component.',
              '初始 SVG 元素或声明了命名空间的 SVG XML。要替换它，请重新挂载组件。',
            ],
          ],
          bounds,
          options('ImageOverlayOptions'),
        ],
        events: layerEvents,
        demo: 'indoor',
      },
    ],
  },
  {
    id: 'vectors',
    title: ['Vector layers and GeoJSON', '矢量图层与 GeoJSON'],
    components: [
      {
        names: ['LCircle'],
        description: [
          'Draw a circle with a radius in meters.',
          '绘制以米为单位指定半径的圆。',
        ],
        props: [
          latlng,
          options('CircleOptions', [
            'Style and radius update reactively.',
            '样式和半径可响应式更新。',
          ]),
        ],
        events: layerEvents,
        demo: 'delivery',
      },
      {
        names: ['LCircleMarker'],
        description: [
          'Draw a circular marker with a radius in pixels.',
          '绘制以像素为单位指定半径的圆形标记。',
        ],
        props: [
          latlng,
          options('CircleMarkerOptions', [
            'Style and radius update reactively.',
            '样式和半径可响应式更新。',
          ]),
        ],
        events: layerEvents,
      },
      {
        names: ['LPolygon'],
        description: [
          'Draw closed shapes, including holes and multiple polygons.',
          '绘制闭合图形，支持内环和多多边形。',
        ],
        props: [
          [
            'latlngs',
            'LatLngExpression[] | LatLngExpression[][] | LatLngExpression[][][]',
            true,
            ['Reactive polygon coordinates.', '可响应式更新的多边形坐标。'],
          ],
          pathOptions,
        ],
        events: layerEvents,
        demo: 'campus',
      },
      {
        names: ['LPolyline'],
        description: ['Draw a line or multiple lines.', '绘制一条或多条折线。'],
        props: [
          [
            'latlngs',
            'LatLngExpression[] | LatLngExpression[][]',
            true,
            ['Reactive line coordinates.', '可响应式更新的折线坐标。'],
          ],
          pathOptions,
        ],
        events: layerEvents,
        demo: 'trails',
      },
      {
        names: ['LRectangle'],
        description: [
          'Draw a rectangle from geographic bounds.',
          '根据地理范围绘制矩形。',
        ],
        props: [
          [
            'latLngBounds',
            'LatLngBoundsExpression',
            true,
            ['Reactive rectangle bounds.', '可响应式更新的矩形范围。'],
          ],
          pathOptions,
        ],
        events: layerEvents,
        demo: 'bounds',
      },
      {
        names: ['LGeojson'],
        description: [
          'Give each feature a unique string or number ID. On update, missing layers are removed and incoming layers are recreated, even when IDs match. Collections without IDs and other GeoJSON values are fully refreshed.',
          '为每个要素设置唯一的字符串或数字 ID。更新时会移除缺失图层，并重建传入图层，即使 ID 未变。缺少 ID 的集合或其他 GeoJSON 值会整体刷新。',
        ],
        props: [
          [
            'geojson',
            'GeoJSON',
            true,
            [
              'Reactive data typed by the geojson package.',
              '可响应式更新的数据，类型来自 geojson 包。',
            ],
          ],
          options('GeoJSONOptions'),
          [
            'featureIdKey',
            'string',
            false,
            [
              'Initial fallback property when Feature.id is absent. Defaults to id.',
              '创建时配置：没有 Feature.id 时采用的属性名，默认为 id。',
            ],
          ],
        ],
        events: layerEvents,
        demo: 'zones',
      },
    ],
  },
  {
    id: 'controls',
    title: ['Controls', '控件'],
    components: [
      {
        names: ['LControl'],
        description: [
          'Render Vue content inside a Leaflet control.',
          '在 Leaflet 控件中渲染 Vue 内容。',
        ],
        props: [
          [
            'position',
            'ControlPosition',
            false,
            [
              'Position at creation. Defaults to topright.',
              '创建时使用的位置，默认为 topright。',
            ],
          ],
        ],
        slot: [
          'The default slot is rendered when the control is added. For reactive UI, put it in a child component rendered by the slot.',
          '默认插槽在添加控件时渲染。如需响应式界面，请把界面逻辑放进插槽渲染的子组件。',
        ],
        demo: 'history',
      },
      {
        names: ['LControlAttribution'],
        description: ['Show attribution for map data.', '显示地图数据来源。'],
        props: [options('AttributionControlOptions')],
      },
      {
        names: ['LControlLayers'],
        description: [
          'Switch base layers or overlays. Leaflet 2 supports options.title for the collapsed toggle.',
          '切换底图或叠加图层。Leaflet 2 可用 options.title 设置折叠按钮标题。',
        ],
        props: [
          [
            'baseLayers',
            'Record<string, Layer>',
            false,
            [
              'Base layers keyed by display label. The user can select one. Read at creation.',
              '以显示名称为键的底图集合，可单选。仅在创建时读取。',
            ],
          ],
          [
            'overlays',
            'Record<string, Layer>',
            false,
            [
              'Overlay layers keyed by display label. Each can be toggled independently. Read at creation.',
              '以显示名称为键的叠加图层集合，可分别开关。仅在创建时读取。',
            ],
          ],
          options('LayersControlOptions'),
        ],
        demo: 'campus',
      },
      {
        names: ['LControlScale'],
        description: ['Display a map scale.', '显示地图比例尺。'],
        props: [options('ScaleControlOptions')],
        demo: 'projected-harbor',
      },
      {
        names: ['LControlZoom'],
        description: [
          'Add zoom buttons. Disable the built-in buttons via LMap’s options.zoomControl if adding your own.',
          '添加缩放按钮。自行添加时，可通过 LMap 的 options.zoomControl 关闭默认按钮。',
        ],
        props: [options('ZoomControlOptions')],
      },
      {
        names: ['LControlFullscreen'],
        description: [
          'Leaflet 2 preview only. Set options.pseudo to true for CSS fullscreen. Listen for enterfullscreen and exitfullscreen on LMap.',
          '仅 Leaflet 2 预览版。将 options.pseudo 设为 true 可使用 CSS 全屏。在 LMap 上监听 enterfullscreen 和 exitfullscreen。',
        ],
        props: [options('FullscreenControlOptions')],
        demo: 'view-sync',
      },
    ],
  },
];
