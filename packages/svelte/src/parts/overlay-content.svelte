<script lang="ts">
  import { getOverlayContext, setDialogContent } from "./context.js";
  import { register } from "./register.js";
  import type { PartProps } from "./types.js";

  let { as, children, ...rest }: PartProps = $props();

  const context = getOverlayContext("Content");
  if (context.isModalDialog) {
    setDialogContent(() => context.contentElement);
  }
</script>

<!-- `hidden` is only the initial state; the controller owns it afterwards. -->
<svelte:element
  this={as ?? "div"}
  use:register={context.setContent}
  id={context.contentId}
  hidden
  aria-labelledby={context.titleId ?? undefined}
  aria-describedby={context.descriptionId ?? undefined}
  {...rest}
>
  {@render children?.({ open: context.isOpen })}
</svelte:element>
