<script lang="ts">
  import './typewriter.css';

  interface Props {
    phrases: string[];
    /** Milliseconds per typed character. */
    typeSpeed?: number;
    /** Milliseconds per deleted character. */
    deleteSpeed?: number;
    /** Milliseconds a finished phrase stays on screen. */
    pause?: number;
    as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
  }

  let { phrases, typeSpeed = 70, deleteSpeed = 30, pause = 1600, as = 'p' }: Props = $props();

  let text = $state('');

  // Restarts whenever a prop changes.
  $effect(() => {
    const list = phrases;
    const speeds = { type: typeSpeed, delete: deleteSpeed, pause };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phrase = 0;
    let length = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      if (reducedMotion) {
        text = list[0] ?? '';
        return;
      }

      const current = list[phrase] ?? '';
      length += deleting ? -1 : 1;
      text = current.slice(0, length);

      let delay = deleting ? speeds.delete : speeds.type;
      if (!deleting && length >= current.length) {
        deleting = true;
        delay = speeds.pause;
      } else if (deleting && length <= 0) {
        deleting = false;
        phrase = (phrase + 1) % list.length;
        delay = 400;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  });
</script>

<svelte:element this={as} class="cy-typewriter">
  <span class="cy-typewriter__sr">{phrases.join(' ')}</span>
  <span class="cy-typewriter__text" aria-hidden="true">{text}</span>
  <span class="cy-typewriter__caret" aria-hidden="true"></span>
</svelte:element>
