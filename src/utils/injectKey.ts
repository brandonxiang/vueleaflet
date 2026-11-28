import { getCurrentInstance } from 'vue';

export const MAP_PROVIDE = 'mapProvide';
export const MARK_PROVIDE = 'markProvide';

const getInjectKey = (category: string, id?: string) => {
  if (id) return `${category}-${id}`;

  let ancestor = getCurrentInstance()?.parent;
  while (ancestor) {
    if (ancestor.exposed?.category === category && ancestor.exposed.id) {
      return `${category}-${ancestor.exposed.id}`;
    }
    ancestor = ancestor.parent;
  }
  return '';
};

/** 如果是根节点，传入id */
export const getMapInjectKey = (key?: string) => {
  return getInjectKey('map', key);
};

export const getMarkerInjectKey = (key?: string) => {
  return getInjectKey('marker', key);
};
