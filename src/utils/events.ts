const pointerEvents = [
  'pointerdown',
  'pointerup',
  'pointerover',
  'pointerout',
  'pointermove',
];

export const mapEvents = [
  'click',
  'dblclick',
  ...pointerEvents,
  'contextmenu',
  'movestart',
  'move',
  'moveend',
  'zoomstart',
  'zoom',
  'zoomend',
  'enterfullscreen',
  'exitfullscreen',
  'layeradd',
  'layerremove',
  'load',
  'unload',
];

export const layerEvents = [
  'click',
  'dblclick',
  ...pointerEvents,
  'contextmenu',
  'add',
  'remove',
  'popupopen',
  'popupclose',
  'tooltipopen',
  'tooltipclose',
];

export const gridLayerEvents = [
  ...layerEvents,
  'loading',
  'load',
  'tileloadstart',
  'tileload',
  'tileerror',
  'tileunload',
];

export const markerEvents = [
  ...layerEvents,
  'dragstart',
  'drag',
  'dragend',
  'movestart',
  'move',
];
