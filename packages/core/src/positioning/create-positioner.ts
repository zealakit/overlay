import {
  autoUpdate as engineAutoUpdate,
  computePosition as engineComputePosition,
} from "@zealakit/ui-engine/position";
import type { PositionReference as EngineReference } from "@zealakit/ui-engine/position";

import type { FloatingElement, ReferenceElement } from "../types/element.js";
import type { Rect } from "../types/geometry.js";
import type { Cleanup } from "../types/lifecycle.js";
import type {
  ArrowData,
  CreatePositionerOptions,
  Positioner,
  PositionerListener,
  PositionerOptions,
  PositionerResult,
} from "../types/positioner.js";
import { isConnected } from "../utils/element.js";
import { isElement } from "../utils/dom.js";
import { parsePlacement } from "./placement.js";
import { resolveStrategy } from "./strategy.js";

/** `strategy` stays undefined until the caller sets it; undefined means automatic. */
type ResolvedOptions = Required<Omit<PositionerOptions, "strategy">> & {
  strategy: PositionerOptions["strategy"];
};

const DEFAULT_OPTIONS: ResolvedOptions = {
  placement: "bottom",
  offset: 0,
  alignOffset: 0,
  flip: true,
  shift: true,
  padding: 0,
  boundary: "clippingAncestors",
  strategy: undefined,
  autoUpdate: true,
  arrow: null,
};

function resolveOptions(patch: Partial<PositionerOptions>): ResolvedOptions {
  return {
    placement: patch.placement ?? DEFAULT_OPTIONS.placement,
    offset: patch.offset ?? DEFAULT_OPTIONS.offset,
    alignOffset: patch.alignOffset ?? DEFAULT_OPTIONS.alignOffset,
    flip: patch.flip ?? DEFAULT_OPTIONS.flip,
    shift: patch.shift ?? DEFAULT_OPTIONS.shift,
    padding: patch.padding ?? DEFAULT_OPTIONS.padding,
    boundary: patch.boundary ?? DEFAULT_OPTIONS.boundary,
    strategy: patch.strategy,
    autoUpdate: patch.autoUpdate ?? DEFAULT_OPTIONS.autoUpdate,
    arrow: patch.arrow ?? DEFAULT_OPTIONS.arrow,
  };
}

/** Merge a patch into resolved options, dropping undefined values (eOPT). */
function mergeDefined(
  base: ResolvedOptions,
  patch: Partial<PositionerOptions>,
): Partial<PositionerOptions> {
  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value !== undefined) {
      merged[key] = value;
    }
  }
  return merged as Partial<PositionerOptions>;
}

function referenceRect(reference: ReferenceElement): Rect {
  if (isElement(reference)) {
    const rect = reference.getBoundingClientRect();
    return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
  }
  return reference.getBoundingClientRect();
}

/**
 * Adapt core's minimal virtual element to the engine's shape.
 *
 * The engine is an implementation detail; core only promises x/y/width/height.
 */
function toEngineReference(reference: ReferenceElement): EngineReference {
  if (isElement(reference)) {
    return reference;
  }

  return {
    getBoundingClientRect: () => reference.getBoundingClientRect(),
    ...(reference.contextElement ? { contextElement: reference.contextElement } : {}),
  };
}

/**
 * Create a collision-aware positioning session backed by
 * `@zealakit/ui-engine/position`.
 *
 * The engine owns the placement math, flip/shift, and auto-update. Core keeps
 * the overlay-facing API, normalizes overlay placements (including `-center`
 * aliases), resolves the CSS strategy, and computes the arrow offset from the
 * engine's measured rects (the engine deliberately ships no arrow middleware).
 */
export function createPositioner(initial: CreatePositionerOptions = {}): Positioner {
  let reference: ReferenceElement | null = initial.reference ?? null;
  let floating: FloatingElement | null = initial.floating ?? null;
  let options = resolveOptions(initial);
  let disposed = false;
  let updateId = 0;
  let stopAutoUpdate: Cleanup | null = null;
  let lastApplied = { x: 0, y: 0 };
  const listeners = new Set<PositionerListener>();

  const computeArrow = (
    currentReference: ReferenceElement,
    currentFloating: FloatingElement,
    x: number,
    y: number,
    placement: PositionerResult["placement"],
  ): ArrowData | null => {
    const arrowElement = options.arrow?.element;
    if (!arrowElement || !isConnected(arrowElement)) {
      return null;
    }

    const referenceBox = referenceRect(currentReference);
    const floatingBox = currentFloating.getBoundingClientRect();
    // The engine returns coordinates in the offset-parent space; the arrow only
    // needs the relative move, so translate the measured rect by the delta.
    const targetX = floatingBox.x + (x - lastApplied.x);
    const targetY = floatingBox.y + (y - lastApplied.y);
    const side = parsePlacement(placement).side;
    const isXAxis = side === "top" || side === "bottom";
    const key = isXAxis ? "x" : "y";

    const referenceLength = isXAxis ? referenceBox.width : referenceBox.height;
    const floatingLength = isXAxis ? floatingBox.width : floatingBox.height;
    const arrowRect = arrowElement.getBoundingClientRect();
    const arrowLength = isXAxis ? arrowRect.width : arrowRect.height;
    const referenceStart = isXAxis ? referenceBox.x : referenceBox.y;
    const targetStart = isXAxis ? targetX : targetY;

    const startDiff = targetStart - referenceStart;
    const endDiff = referenceStart + referenceLength - targetStart - floatingLength;
    const centerToReference = endDiff / 2 - startDiff / 2;

    const clientSize =
      (isXAxis
        ? (currentFloating as HTMLElement).clientWidth
        : (currentFloating as HTMLElement).clientHeight) || floatingLength;
    const padding = options.arrow?.padding ?? 0;
    const min = padding;
    const max = clientSize - arrowLength - padding;
    const center = clientSize / 2 - arrowLength / 2 + centerToReference;
    const offset = Math.max(min, Math.min(max, center));

    return key === "x"
      ? { x: offset, centerOffset: center - offset }
      : { y: offset, centerOffset: center - offset };
  };

  const computeSync = (): PositionerResult | null => {
    if (disposed) {
      return null;
    }

    const currentReference = reference;
    const currentFloating = floating;
    if (!currentReference || !currentFloating) {
      return null;
    }
    if (!isConnected(currentFloating)) {
      return null;
    }
    if (isElement(currentReference) && !isConnected(currentReference)) {
      return null;
    }

    try {
      const placement = parsePlacement(options.placement).placement;
      const strategy = resolveStrategy(currentReference, options.strategy);
      const result = engineComputePosition(
        toEngineReference(currentReference),
        currentFloating as HTMLElement,
        {
          placement,
          strategy,
          offset: { mainAxis: options.offset, crossAxis: options.alignOffset },
          flip: options.flip ? { padding: options.padding } : false,
          shift: options.shift ? { padding: options.padding } : false,
          padding: options.padding,
          ...(options.boundary !== undefined ? { boundary: options.boundary } : {}),
        },
      );
      const arrow = computeArrow(
        currentReference,
        currentFloating,
        result.x,
        result.y,
        result.placement,
      );
      lastApplied = { x: result.x, y: result.y };

      return {
        x: result.x,
        y: result.y,
        placement: result.placement,
        strategy: result.strategy,
        ...(arrow ? { arrow } : {}),
      };
    } catch {
      return null;
    }
  };

  const update = async (): Promise<PositionerResult | null> => {
    if (disposed) {
      return null;
    }

    const id = ++updateId;
    const currentReference = reference;
    const currentFloating = floating;

    // Let a newer `update()` or option change supersede this one, matching the
    // old async platform's behaviour.
    await Promise.resolve();
    if (disposed || id !== updateId) {
      return null;
    }

    const result = computeSync();
    if (disposed || id !== updateId) {
      return null;
    }
    if (reference !== currentReference || floating !== currentFloating) {
      return null;
    }
    if (!result) {
      return null;
    }

    for (const listener of [...listeners]) {
      listener(result);
    }
    return result;
  };

  const stopWatching = (): void => {
    stopAutoUpdate?.();
    stopAutoUpdate = null;
  };

  const startWatching = (): void => {
    stopWatching();

    if (disposed || !options.autoUpdate) {
      return;
    }
    if (!reference || !floating || !isConnected(floating)) {
      return;
    }
    if (isElement(reference) && !isConnected(reference)) {
      return;
    }

    // The engine calls `update` once immediately; `refresh` already does that,
    // so skip the synchronous first call to keep a single notification.
    let skipInitial = true;
    const stop = engineAutoUpdate(toEngineReference(reference), floating as HTMLElement, () => {
      if (skipInitial) {
        skipInitial = false;
        return;
      }
      void update();
    });
    skipInitial = false;
    stopAutoUpdate = stop;
  };

  const refresh = (): void => {
    if (disposed) {
      return;
    }
    startWatching();
    void update();
  };

  refresh();

  return {
    get isDisposed() {
      return disposed;
    },
    setReference(next) {
      if (disposed) {
        return;
      }
      reference = next;
      refresh();
    },
    setFloating(next) {
      if (disposed) {
        return;
      }
      floating = next;
      lastApplied = { x: 0, y: 0 };
      refresh();
    },
    setOptions(patch) {
      if (disposed) {
        return;
      }
      options = resolveOptions(mergeDefined(options, patch));
      refresh();
    },
    update,
    subscribe(listener) {
      if (disposed) {
        return () => {};
      }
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
      updateId += 1;
      stopWatching();
      listeners.clear();
      reference = null;
      floating = null;
    },
  };
}
