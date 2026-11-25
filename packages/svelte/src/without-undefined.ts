/** An option object in which any key may also hold an explicit `undefined`. */
export type OptionsPatch<T> = { [K in keyof T]?: T[K] | undefined };

/**
 * Drop keys whose value is undefined, for creation-time option objects.
 *
 * Never use it on an update path: updates merge `{ ...old, ...next }`, where a
 * missing key keeps the old value and only an explicit undefined resets it.
 */
export function withoutUndefined<T>(patch: OptionsPatch<T>): T {
  return Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined)) as T;
}
