<script lang="ts">
  import './decrypt-text.css';

  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/';

  const scramble = (text: string) =>
    [...text].map((c) => (c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');

  interface Props {
    text: string;
    /** Milliseconds per revealed character. */
    speed?: number;
    class?: string;
  }

  let { text, speed = 35, class: className = '' }: Props = $props();

  let count = $state(0);
  let noise = $state('');
  let timer: ReturnType<typeof setInterval> | undefined;

  function play() {
    clearInterval(timer);
    // With reduced motion, the first tick reveals everything.
    const step = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 1;

    let next = 0;
    timer = setInterval(() => {
      next = Math.min(text.length, next + step);
      count = next;
      noise = scramble(text.slice(next));
      if (next >= text.length) clearInterval(timer);
    }, speed);
  }

  // Replays whenever text or speed change.
  $effect(() => {
    play();
    return () => clearInterval(timer);
  });
</script>

<p class={['cy-decrypt', className]} onmouseenter={play}>
  <span class="cy-sr-only">{text}</span>
  <span aria-hidden="true">{text.slice(0, count)}<span class="cy-decrypt__noise">{noise}</span></span>
</p>
