<script lang="ts">
  import type { Snippet } from 'svelte';
  import './alert.css';

  type Tone = 'info' | 'success' | 'warning' | 'danger';

  const DEFAULT_TAGS: Record<Tone, string> = {
    info: 'SYS',
    success: 'OK',
    warning: 'WARN',
    danger: 'ERR',
  };

  interface Props {
    title: string;
    children?: Snippet;
    tone?: Tone;
    /** Short label in the badge, e.g. "SYS" or "ERR". */
    tag?: string;
  }

  let { title, children, tone = 'info', tag }: Props = $props();
</script>

<!-- Errors interrupt screen readers; everything else is announced politely. -->
<div class={['cy-alert', tone !== 'info' && `cy-alert--${tone}`]} role={tone === 'danger' ? 'alert' : 'status'}>
  <span class="cy-alert__tag">{tag ?? DEFAULT_TAGS[tone]}</span>
  <div>
    <p class="cy-alert__title">{title}</p>
    {#if children}<p class="cy-alert__body">{@render children()}</p>{/if}
  </div>
</div>
