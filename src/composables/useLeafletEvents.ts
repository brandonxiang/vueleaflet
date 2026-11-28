import type { Evented, LeafletEvent } from 'leaflet';
import type { useAttrs } from 'vue';

export type LeafletEventHandler = (event: LeafletEvent) => void;

export const bindLeafletEvents = (
  target: Evented,
  events: Record<string, LeafletEventHandler | undefined>
) => {
  Object.entries(events).forEach(([eventName, handler]) => {
    if (handler) {
      target.on(eventName, handler);
    }
  });

  return () => {
    Object.entries(events).forEach(([eventName, handler]) => {
      if (handler) {
        target.off(eventName, handler);
      }
    });
  };
};

type Attrs = ReturnType<typeof useAttrs>;

const toVueListenerName = (eventName: string) => {
  return `on${eventName.charAt(0).toUpperCase()}${eventName.slice(1)}`;
};

// Leaflet 2 renamed mouse events to pointer events. Keep older Vue listeners working.
const legacyMouseEvents: Record<string, string> = {
  pointerdown: 'mousedown',
  pointerup: 'mouseup',
  pointerover: 'mouseover',
  pointerout: 'mouseout',
  pointermove: 'mousemove',
};

export function excludeLeafletListeners(attrs: Attrs, eventNames: string[]) {
  const excluded = new Set(
    eventNames.flatMap((name) => {
      const legacy = legacyMouseEvents[name];
      return legacy
        ? [toVueListenerName(name), toVueListenerName(legacy)]
        : [toVueListenerName(name)];
    })
  );
  return Object.fromEntries(
    Object.entries(attrs).filter(([key]) => !excluded.has(key))
  );
}

export const bindLeafletEventsFromAttrs = (
  target: Evented,
  attrs: Attrs,
  eventNames: string[]
) => {
  const events = eventNames.reduce<
    Record<string, LeafletEventHandler | undefined>
  >((result, eventName) => {
    const legacyName = legacyMouseEvents[eventName];
    const listeners = new Set(
      [
        attrs[toVueListenerName(eventName)],
        legacyName ? attrs[toVueListenerName(legacyName)] : undefined,
      ].filter((listener) => typeof listener === 'function')
    );

    if (listeners.size) {
      result[eventName] = (event) => {
        for (const listener of listeners) listener(event);
      };
    }

    return result;
  }, {});

  return bindLeafletEvents(target, events);
};
