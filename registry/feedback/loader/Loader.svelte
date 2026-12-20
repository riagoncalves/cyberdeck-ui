<script lang="ts">
  import './loader.css';

  let { label = 'Loading' }: { label?: string } = $props();
</script>

<div class="cy-loader" role="status">
  <span class="cy-loader__bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
  <span class="cy-loader__text">{label}</span>
</div>
