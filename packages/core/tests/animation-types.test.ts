import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { AnimationTiming, ResolvedAnimationTiming } from "@zealakit/ui-engine/presence";
import type {
  AnimationConfig,
  AnimationDirectionSetting,
  AnimationEasing,
  AnimationTimingFunction,
  AnimationType,
  CustomAnimation,
  ResolvedAnimationConfig,
} from "../dist/index.js";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

/** The declarations overlay kept before E37, copied as they were. */
type OldTimingFunction = "ease-in-out" | "linear";
type OldEasing = OldTimingFunction | "ease" | "ease-in" | "ease-out" | (string & {});
type OldExtras = {
  type?: AnimationType;
  direction?: AnimationDirectionSetting;
  custom?: CustomAnimation;
};
type OldConfig = {
  enabled?: boolean;
  duration?: number;
  delay?: number;
  easing?: OldEasing;
} & OldExtras;
type OldResolvedExtras = {
  type: AnimationType;
  direction: AnimationDirectionSetting;
  custom: CustomAnimation | null;
};
type OldResolved = {
  enabled: boolean;
  duration: number;
  delay: number;
  easing: OldEasing;
} & OldResolvedExtras;

const same: [
  Equal<AnimationTimingFunction, OldTimingFunction>,
  Equal<AnimationEasing, OldEasing>,
  Equal<AnimationConfig, AnimationTiming & OldExtras>,
  Equal<ResolvedAnimationConfig, ResolvedAnimationTiming & OldResolvedExtras>,
  AnimationConfig extends AnimationTiming ? true : false,
  OldConfig extends AnimationConfig ? true : false,
  AnimationConfig extends OldConfig ? true : false,
  OldResolved extends ResolvedAnimationConfig ? true : false,
  ResolvedAnimationConfig extends OldResolved ? true : false,
] = [true, true, true, true, true, true, true, true, true];

test("[E37] overlay's animation types keep their shape", () => {
  assert.deepEqual(same, [true, true, true, true, true, true, true, true, true]);
});

test("[E37] overlay imports the timing types from the engine", () => {
  const declaration = readFileSync(
    new URL("../dist/types/animation.d.ts", import.meta.url),
    "utf8",
  );
  assert.match(declaration, /@zealakit\/ui-engine\/presence/);
});
