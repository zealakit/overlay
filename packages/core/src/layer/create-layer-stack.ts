import { createLayer } from "@zealakit/ui-engine";
import type {
  LayerHandle as EngineLayerHandle,
  LayerOptions as EngineLayerOptions,
} from "@zealakit/ui-engine";
import type {
  LayerBoundarySource,
  LayerElementSource,
  LayerEntry,
  LayerStack,
  LayerStackHandle,
  LayerStackLease,
  LayerStackListener,
  LayerStackOptions,
  LayerStackRegistration,
  LayerStackRegistry,
} from "../types/layer.js";
import { resolveElement } from "../utils/element.js";

type StackRecord = {
  handle: LayerStackHandle;
  engine: EngineLayerHandle;
  parentId: string | null;
};

/**
 * Shared layer stack backed by the engine's page-wide stack.
 *
 * The engine owns ordering, Escape and outside-press dismissal; this wrapper
 * keeps overlay's `LayerStack` vocabulary for the adapters: registration
 * options map to `LayerOptions`, engine reasons map to overlay's
 * `DismissReason`, and snapshots expose overlay handles.
 *
 * There are no document listeners here: the engine's listener hub owns them
 * (§3 rule 5, P1/P2).
 */
export function createLayerStack(_options: LayerStackOptions = {}): LayerStack {
  const records = new Map<string, StackRecord>();
  const order: StackRecord[] = [];
  const byHandle = new WeakMap<LayerStackHandle, StackRecord>();
  const listeners = new Set<LayerStackListener>();
  let disposed = false;

  const toEntry = (record: StackRecord): LayerEntry => ({
    id: record.handle.id,
    parentId: record.parentId,
  });

  const notify = (): void => {
    const snapshot = order.map(toEntry);
    for (const listener of [...listeners]) {
      listener(snapshot);
    }
  };

  const remove = (id: string): boolean => {
    const record = records.get(id);
    if (disposed || record === undefined) {
      return false;
    }

    records.delete(id);
    byHandle.delete(record.handle);
    const index = order.indexOf(record);
    if (index !== -1) {
      order.splice(index, 1);
    }

    // The engine re-parents surviving children to this layer's parent (D4);
    // mirror that in the snapshots.
    for (const child of order) {
      if (child.parentId === id) {
        child.parentId = record.parentId;
      }
    }

    record.engine.release();
    notify();
    return true;
  };

  return {
    get size() {
      return records.size;
    },

    register(layerOptions: LayerStackRegistration = {}) {
      if (disposed) {
        throw new Error("[overlay-core] Layer stack is disposed.");
      }

      const parent = layerOptions.parent ?? null;
      if (parent !== null && !byHandle.has(parent)) {
        // Page-global engine ids are unique, so a handle from another stack is
        // reported as unknown rather than colliding on the old `layer-1` id.
        throw new Error(`[overlay-core] Unknown parent layer: "${parent.id}".`);
      }
      const parentRecord = parent === null ? null : (byHandle.get(parent) ?? null);

      const inside: EngineLayerOptions["inside"] = [];
      const reference = resolveElement(layerOptions.reference ?? null);
      if (reference !== null) {
        inside.push(reference as HTMLElement);
      }
      for (const boundary of resolveBoundaries(layerOptions.boundaries)) {
        const element = resolveElement(boundary);
        if (element !== null) {
          inside.push(element as HTMLElement);
        }
      }

      const engine = createLayer({
        // Overlay works in `Element`; the engine's sources are `HTMLElement`.
        element: (layerOptions.element ?? null) as EngineLayerOptions["element"],
        inside,
        parent: parentRecord?.engine ?? null,
        modal: layerOptions.modal ?? false,
        dismiss: {
          escapeKey: layerOptions.dismissOnEscape ?? true,
          outsidePress: layerOptions.dismissOnOutsidePress ?? true,
        },
        onDismiss: (reason) => {
          layerOptions.onDismiss?.(reason);
        },
      });

      const id = layerOptions.id ?? engine.id;
      if (records.has(id)) {
        engine.release();
        throw new Error(`[overlay-core] Duplicate layer id: "${id}".`);
      }

      const parentId = parentRecord?.handle.id ?? null;
      const handle: LayerStackHandle = {
        id,
        parentId,
        get isRegistered() {
          return records.has(id) && !disposed;
        },
        get isTopmost() {
          return engine.isTopmost();
        },
        dispose() {
          remove(id);
        },
      };

      const record: StackRecord = { handle, engine, parentId };
      records.set(id, record);
      byHandle.set(handle, record);
      order.push(record);
      notify();

      return handle;
    },

    getTopmost() {
      const top = order[order.length - 1];
      return top === undefined ? null : toEntry(top);
    },

    isTopmost(id: string) {
      const record = records.get(id);
      return record !== undefined && record.engine.isTopmost();
    },

    subscribe(listener: LayerStackListener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      for (const record of [...order]) {
        record.engine.release();
      }
      records.clear();
      listeners.clear();
      order.length = 0;
    },
  };
}

function resolveBoundaries(source: LayerBoundarySource | undefined): readonly LayerElementSource[] {
  if (source === undefined) {
    return [];
  }
  if (Array.isArray(source)) {
    return source as readonly LayerElementSource[];
  }
  return [source as LayerElementSource];
}

/**
 * Per-document registry kept for the adapters' shared-stack contract.
 *
 * The engine already keeps one page-wide stack; this registry only shares the
 * wrapper object so a React and a Vue overlay acquire the same `LayerStack`.
 */
export function createLayerStackRegistry(): LayerStackRegistry {
  const stacks = new WeakMap<Document, { stack: LayerStack; references: number }>();

  return {
    acquire(documentRef: Document): LayerStackLease {
      const existing = stacks.get(documentRef);
      const entry = existing ?? {
        stack: createLayerStack({ document: documentRef }),
        references: 0,
      };
      if (!existing) {
        stacks.set(documentRef, entry);
      }
      entry.references += 1;

      let released = false;
      return {
        stack: entry.stack,
        release() {
          if (released) {
            return;
          }
          released = true;
          entry.references -= 1;
          if (entry.references === 0) {
            entry.stack.dispose();
            stacks.delete(documentRef);
          }
        },
      };
    },
  };
}

// X7: a module-local registry. Two bundled Core copies therefore get two
// wrapper objects, which is fine: ordering and dismissal live in the engine's
// page-wide stack, so every wrapper still sees the same layers in the same order.
const sharedLayerStackRegistry = createLayerStackRegistry();

/**
 * Shared per-document layer stack used by all adapters by default.
 *
 * Every adapter's wrapper talks to the same engine stack, so a React overlay
 * and a Vue overlay on one page share ordering, Escape, and outside presses.
 */
export function acquireSharedLayerStack(documentRef: Document): LayerStackLease {
  return sharedLayerStackRegistry.acquire(documentRef);
}
