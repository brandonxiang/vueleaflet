import {
  GridLayer,
  type Coords,
  type DoneCallback,
  type GridLayerOptions,
  type Point,
} from 'leaflet';

export interface GridTileContext {
  tile: HTMLDivElement;
  coords: Coords;
  size: Point;
  signal: AbortSignal;
}

export type GridTileRenderer = (
  context: GridTileContext
) => void | Promise<void>;

export class CallbackGridLayer extends GridLayer {
  private readonly tiles = new WeakMap<HTMLElement, AbortController>();

  constructor(
    private readonly renderTile: GridTileRenderer,
    options?: GridLayerOptions
  ) {
    super(options);
    this.on('tileunload', ({ tile }) => {
      this.tiles.get(tile)?.abort();
      this.tiles.delete(tile);
    });
  }

  override createTile(coords: Coords, done: DoneCallback): HTMLElement {
    const tile = document.createElement('div');
    const controller = new AbortController();
    const { signal } = controller;
    this.tiles.set(tile, controller);

    // Leaflet registers the element after createTile returns, including for synchronous renderers.
    void Promise.resolve().then(async () => {
      if (signal.aborted) return;
      try {
        await this.renderTile({
          tile,
          coords,
          size: this.getTileSize(),
          signal,
        });
      } catch (error) {
        if (!signal.aborted)
          done(error || new Error('Tile rendering failed'), tile);
        return;
      }
      if (!signal.aborted) done(null, tile);
    });
    return tile;
  }
}
