---
name: overlay-architecture
description: >-
  Use for any Zealakit Overlay code, test, documentation, or release work:
  deciding where logic belongs, implementing packages, keeping Core and
  adapters separated, validating behavior, and packaging releases.
---

# Zealakit Overlay

Read `.agents/AGENTS.md` first. Keep this file compact; add separate skills only for other source trees.

## Map

```text
vanilla ─┐
react ───┤
vue ─────┼──> @zealakit/overlay
svelte ──┘

examples/* -> adapters
docs/ (9-locale overviews + package docs) -> product documentation
```

- **Core** (`packages/core`, `@zealakit/overlay`) owns types, positioning (incl. arrow geometry), animation
  runner, layers, dismissal, focus, lifecycle, scroll lock, and the shared DOM overlay controller.
- **Adapters** own framework lifecycle and idiomatic APIs:
  - vanilla: declarative `data-*` markup (`initOverlays`) + DOM controllers
  - react: compound components + hooks
  - vue: compound components (render functions) + composables
  - svelte: compound components (`.svelte`, root entry) + controllers + actions
- **Docs** live in `README.md`, `docs/overview/overview.<locale>.md` (9 locales), `docs/packages/<pkg>/overview.<locale>.md` (9 locales), and concise npm cards at `packages/<pkg>/README.md`, structured by the [readme-system skill](../readme-system/SKILL.md). Keep examples as integration references, not a documentation app.

## Tree

```text
overlay/
├── .agents/
│   ├── AGENTS.md                 # hard rules, commands, boundaries
│   ├── rules/overlay.mdc         # editor always-apply rule
│   └── skills/
│       ├── overlay/SKILL.md      # this workflow
│       └── readme-system/SKILL.md # README structure spec
├── AGENTS.md    -> .agents/AGENTS.md
├── CLAUDE.md    -> .agents/AGENTS.md
├── .cursor      -> .agents
├── assets/                       # README cover image
├── docs/                         # 9-locale overviews and package docs
├── examples/                     # vanilla, react, vue, svelte, nextjs, astro
├── packages/
│   ├── core/src/                 # controller, positioning, layer, focus, ...
│   ├── vanilla/src/              # DOM controllers + low-level APIs
│   ├── react/src/                # components + hooks
│   ├── vue/src/                  # composables + render-function components
│   └── svelte/src/               # components + controllers + actions
├── monitor/                      # local dependency dashboard
├── scripts/                      # packaging + README + guard checks
├── CHANGELOG.md
├── README.md
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── .oxlintrc.json
└── .oxfmtrc.json
```

Each package uses `src/` (public barrel + implementation), `tests/`, and generated `dist/`.
Keep integration demos in `examples/`, documentation in READMEs, and generated output
out of agent guidance.

## Boundaries

- Dependency direction: adapters → Core → `@zealakit/ui-engine` (peer). Never Core → adapter/framework.
- No adapter imports another adapter.
- Zero runtime dependencies (`"dependencies": {}`) across all 5 published packages; positioning, layers, focus, and scroll lock delegate to `@zealakit/ui-engine` (`^1.0.0` peer).
- No default CSS or styling system.
- Do not add speculative APIs, placeholders, or unimplemented components.
- Keep `workspace:^` for `@zealakit/overlay` in adapter manifests.

## Change workflow

1. Identify the owning package and existing tests.
2. Put shared contracts/math/DOM policy in Core; framework lifecycle in the adapter.
3. Use TypeScript `type` aliases, `import type`, explicit `.js` relative imports.
4. Keep imports SSR-safe: no browser globals at module init or during render.
5. Clean up listeners, observers, layers, portals, focus traps, and scroll locks.
6. Export only implemented public APIs and their types from `src/index.ts`.
7. Add focused tests in the owning package; run `pnpm check`.
8. Update the READMEs (all three languages) when public behavior changes; load the
   [readme-system skill](../readme-system/SKILL.md) and run `pnpm readme:check`.

### Framework notes

- **React:** `"use client"` where required; refs/effects; Strict Mode cleanup;
  positioning updates must commit before paint.
- **Vue:** `MaybeRefOrGetter`, shallow refs, correct watcher flush, `onScopeDispose`.
- **Svelte:** Svelte 5 actions/controllers; mount/cleanup via `onMount`/`onDestroy`. The package
  builds with `svelte-package` (not plain `tsc`); components live in `src/parts/` and are
  re-exported from the root entry `src/index.ts`. Tests compile `.svelte` files through a
  `registerHooks` loader in `tests/setup.ts`.
- **Component parts (Vue/Svelte/Vanilla):** keep them thin over `createOverlayController`; do
  not reimplement behavior. A dialog backdrop that wraps the content portals as one unit.
- **Vanilla:** controller options/types; `destroy()` restores portal, listeners, and ARIA/DOM state.
- **Dialog/ContextMenu:** preserve topmost layer, focus, inertness, scroll lock, and Escape order.

## Verification

```bash
pnpm --filter @zealakit/overlay-<pkg> run typecheck
pnpm --filter @zealakit/overlay-<pkg> run test
pnpm check
```

- Tests use Node + happy-dom, React Testing Library, Vue Test Utils, and compiled Svelte
  fixtures. Do not add a second test framework/DOM library.
- For real layout/scroll/focus bugs, verify in a browser against an example. Do not claim a
  visual fix from mocked coordinates alone.
- For release changes, follow the Release section below; inspect tarballs and test isolated
  consumers. Never publish or require credentials unless explicitly asked.

## Positioning engine decision

`@zealakit/ui-engine/position` sits behind the Core-owned `createPositioner()`. Native-only positioning
(CSS anchor, native popover) was rejected because browser support is uneven and it cannot cover
virtual anchors; sharing positioning math, layers, focus scopes, and scroll locking through
`@zealakit/ui-engine` keeps all Zealakit primitives zero-dependency and synchronized across one
page-wide runtime.

## Release

- All five packages (`@zealakit/overlay`, `-vanilla`, `-react`, `-vue`, `-svelte`) share one version and are published to npm (`"private": false`). Adapters declare `@zealakit/overlay` (`workspace:^`) and `@zealakit/ui-engine` (`^1.0.0`) as peer dependencies and never bundle them.
- Shared page state (layer stack, focus scopes, scroll lock, modal background, id counter) lives in `@zealakit/ui-engine` via `Symbol.for` protocol v1 keys; `tests/bundled-copies.test.ts` guards multi-copy behavior.
- Peer ranges: React `^18.0.0 || ^19.0.0`, Vue `^3.5.0`, Svelte `^5.20.0`, `@zealakit/ui-engine` `^1.0.0`.
- Preflight: `pnpm install --frozen-lockfile`, `pnpm clean`, `pnpm check`, `pnpm readme:check`,
  build every example, then `pnpm pack:packages` (tarballs in `artifacts/`, no publish).
- Inspect each tarball: only `package.json`, `README.md`, `LICENSE`, and `dist/**`; no `workspace:` in published manifests; `main`/`module`/`types`/`exports` point into `dist`; no sources, tests, source maps, absolute paths, or credentials; metadata has repository, homepage, bugs, license, engines, and framework/engine peers.
- Publishing is manual and needs explicit authorization: run `pnpm npm:publish:check`, then `pnpm npm:publish:all` (or `pnpm npm:publish:<pkg>`). No CI or automated publishing. Tag `vX.Y.Z` only after preflight.

## Documentation

- READMEs and `docs/` overviews are the product documentation; follow the
  [readme-system skill](../readme-system/SKILL.md) for structure, tables, links, and voice.
- User-facing integration skills live in `skills/overlay-<framework>.md`; internal agent guidance
  stays in `.agents/`. Link the former from the root and package READMEs, never the latter.
- Keep `README.md`, `docs/overview/overview.<locale>.md`, `docs/packages/<pkg>/overview.<locale>.md`, and `packages/<pkg>/README.md` synchronized with public APIs across all 9 locales (`en-US`, `vi-VN`, `zh-CN`, `ru-RU`, `es-ES`, `ja-JP`, `lo-LA`, `fr-FR`, `de-DE`).
- Use absolute GitHub links, because npm breaks relative ones.
- Document implemented behavior only; state limitations clearly. There is no docs app.

## Reuse

To support another source tree, copy this file to
`.agents/skills/<source>/SKILL.md`, change `name`/`description` and paths, and add it to
`.agents/AGENTS.md`. Keep hard repository rules in `AGENTS.md`; keep this file compact.
