<script lang="ts">
  import { getOverlayContext } from "./context.js";
  import { register } from "./register.js";
  import type { PartProps } from "./types.js";

  let { as, children, ...rest }: PartProps = $props();

  const context = getOverlayContext("Trigger");
  const tag = $derived(as ?? (context.kind === "context-menu" ? "div" : "button"));

  // Rendered here so the server markup already has what the controller would add.
  const isTooltip = $derived(context.kind === "tooltip");
  const hasPopup = $derived(
    context.kind === "dialog" ? "dialog" : context.kind === "context-menu" ? "menu" : undefined,
  );
</script>

<svelte:element
  this={tag}
  use:register={context.setTrigger}
  type={tag === "button" ? "button" : undefined}
  tabindex={context.kind === "context-menu" ? 0 : undefined}
  id={isTooltip ? undefined : `${context.contentId}-trigger`}
  aria-haspopup={hasPopup}
  aria-expanded={isTooltip ? undefined : context.isOpen}
  aria-controls={context.isOpen ? context.controlsId : undefined}
  {...rest}
>
  {@render children?.({ open: context.isOpen })}
</svelte:element>
