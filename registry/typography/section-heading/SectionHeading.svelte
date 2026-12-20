<script lang="ts">
  import './section-heading.css';

  interface Props {
    title: string;
    subtitle?: string;
    /** Shown above the title as "// 01". */
    index?: number;
    as?: 'h1' | 'h2' | 'h3';
  }

  let { title, subtitle, index, as = 'h2' }: Props = $props();
</script>

<div class="cy-section-heading">
  {#if index !== undefined}
    <span class="cy-section-heading__index">// {String(index).padStart(2, '0')}</span>
  {/if}
  <svelte:element this={as} class="cy-section-heading__title" data-text={title}>{title}</svelte:element>
  <div class="cy-section-heading__divider" aria-hidden="true"><span></span><i></i><span></span></div>
  {#if subtitle}
    <p class="cy-section-heading__subtitle">{subtitle}</p>
  {/if}
</div>
