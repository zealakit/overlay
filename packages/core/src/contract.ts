export const CONTRACT_VERSION = "1.0.0" as const;

export type ReactPropAliasMap = Readonly<Record<string, string>>;

export const REACT_PROP_NAMES: ReactPropAliasMap = Object.freeze({
  tabindex: "tabIndex",
  readonly: "readOnly",
});

export function toReactProps<T extends Record<string, unknown>>(props: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    const mapped = Object.hasOwn(REACT_PROP_NAMES, key) ? REACT_PROP_NAMES[key] : undefined;
    if (mapped !== undefined && Object.hasOwn(props, mapped)) {
      continue;
    }
    const targetKey = mapped ?? key;
    if (targetKey === "__proto__") {
      continue;
    }
    Object.defineProperty(out, targetKey, {
      value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }
  return out;
}

export const PRIMITIVE_CONTRACT = Object.freeze({
  version: CONTRACT_VERSION,
  reactPropNames: REACT_PROP_NAMES,
  toReactProps,
});
