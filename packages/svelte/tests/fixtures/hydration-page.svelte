<script lang="ts">
  import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuTrigger,
    Dialog,
    DialogContent,
    DialogTrigger,
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "../../dist/index.js";
</script>

<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>Body</PopoverContent>
</Popover>
<Dialog>
  <DialogTrigger>Open dialog</DialogTrigger>
  <DialogContent>Dialog body</DialogContent>
</Dialog>
<ContextMenu>
  <ContextMenuTrigger>Area</ContextMenuTrigger>
  <ContextMenuContent>Menu</ContextMenuContent>
</ContextMenu>
