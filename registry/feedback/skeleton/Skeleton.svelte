<script lang="ts">
  import './skeleton.css';

  interface Props {
    /** Any CSS width, e.g. "60%" or "8rem". */
    width?: string;
    height?: string;
    /** block: a square with cut corners, for avatars and thumbnails. */
    shape?: 'line' | 'block';
  }

  let { width, height, shape = 'line' }: Props = $props();
</script>

<span
  class={['cy-skeleton', shape === 'block' && 'cy-skeleton--block']}
  style:--cy-skeleton-width={width}
  style:--cy-skeleton-height={height}
  aria-hidden="true"
></span>
