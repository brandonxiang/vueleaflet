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
const layerEvents = ['click', 'add', 'remove', 'popupopen', 'tooltipopen'];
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
        events: [
          'click',
          'pointermove',
          'movestart',
          'move',
          'moveend',
          'zoomstart',
          'zoom',
          'zoomend',
          'layeradd',
          'layerremove',
          'enterfullscreen',
          'exitfullscreen',
          'update:center',
          'update:zoom',
        ],
        slot: childLayers,
        demo: 'view-sync',
      },
      {
        names: ['LPane'],
        description: [
          'Create a named pane to control how Leaflet layers stack. Set a layer’s options.pane to the same name.',
          '创建命名窗格来控制图层堆叠顺序。将图层的 options.pane 设为相同名称。',
        ],
        props: [
          ['name', 'string', true, ['Pane name.', '窗格名称。']],
          ['zIndex', 'number', false, ['Stacking order.', '堆叠顺序。']],
          ['className', 'string', false, ['CSS class.', 'CSS 类名。']],
          ['style', 'CSSProperties', false, ['Inline style.', '内联样式。']],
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
        slot: childLayers,
        demo: 'coffee',
      },
      {
        names: ['LFeatureGroup'],
        description: [
          'Group layers when you need shared events or bounds.',
          '将需要共享事件或计算整体范围的图层分组。',
        ],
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
            'WMS parameters can update reactively.',
            'WMS 参数可响应式更新。',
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
          'Pass latlng or its alias position. Set rotation to an angle in degrees or null to clear it. Leaflet 2’s DefaultIcon accepts a color option.',
          '传入 latlng 或其别名 position。rotation 以度为单位，传入 null 可清除旋转。Leaflet 2 的 DefaultIcon 支持 color 选项。',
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
            'latlng / position',
            'LatLngExpression',
            true,
            [
              'Provide either prop. Position updates reactively.',
              '提供其中一个即可，位置可响应式更新。',
            ],
          ],
          options('MarkerOptions', [
            'Icon, opacity, zIndexOffset, draggable, and rotation update reactively.',
            'icon、opacity、zIndexOffset、draggable 和 rotation 可响应式更新。',
          ]),
        ],
        events: [
          'click',
          'dragstart',
          'drag',
          'dragend',
          'move',
          'popupopen',
          'tooltipopen',
        ],
        demo: 'bus',
      },
      {
        names: ['LPopup'],
        description: [
          'Add a popup to a marker or place one at a standalone position.',
          '为标记添加弹窗，或在指定位置独立显示弹窗。',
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
          'Label a marker or a standalone map position.',
          '为标记或独立地图坐标添加提示。',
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
            ['Video URL or fallback URLs.', '视频 URL 或备选 URL 列表。'],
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
              'SVG element or SVG XML with a namespace.',
              'SVG 元素或声明了命名空间的 SVG XML。',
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
              'Fallback property when Feature.id is absent. Defaults to id.',
              '没有 Feature.id 时采用的属性名，默认为 id。',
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
              'Control position. Defaults to topright.',
              '控件位置，默认为 topright。',
            ],
          ],
        ],
        slot: [
          'Put custom controls in the default slot.',
          '在默认插槽中放置自定义控件。',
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
        props: [options('LayersControlOptions')],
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
