<script lang="ts">
  import type { PartProps } from "./types.js";
  import OverlayBlock from "./overlay-block.svelte";

  let props: PartProps = $props();
</script>

<OverlayBlock role="group" {...props} />
