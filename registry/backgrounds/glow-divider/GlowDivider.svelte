<script lang="ts">
  import './glow-divider.css';

  let { label }: { label?: string } = $props();
</script>

<div class="cy-divider" role="separator">
  <span></span>
  {#if label}<b>{label}</b>{:else}<i></i>{/if}
  <span></span>
</div>
