<script lang="ts">
  import './avatar.css';

  interface Props {
    name: string;
    /** Photo URL. Without one, the initials are shown. */
    src?: string;
    size?: 'sm' | 'md' | 'lg';
    status?: 'online' | 'away' | 'busy' | 'offline';
  }

  let { name, src, size = 'md', status }: Props = $props();

  const initials = $derived(
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase(),
  );
</script>

<span
  class={['cy-avatar', size !== 'md' && `cy-avatar--${size}`]}
  data-status={status}
  role="img"
  aria-label={status ? `${name}, ${status}` : name}
>
  <span class="cy-avatar__frame">
    {#if src}<img {src} alt="" />{:else}<span class="cy-avatar__initials">{initials}</span>{/if}
  </span>
</span>
