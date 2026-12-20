<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import './typewriter.css';

const { phrases, typeSpeed = 70, deleteSpeed = 30, pause = 1600, as = 'p' } = defineProps<{
  phrases: string[];
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Milliseconds per deleted character. */
  deleteSpeed?: number;
  /** Milliseconds a finished phrase stays on screen. */
  pause?: number;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
}>();

const text = ref('');
let timer = 0;

const start = () => {
  window.clearTimeout(timer);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phrase = 0;
  let length = 0;
  let deleting = false;

  const tick = () => {
    if (reducedMotion) {
      text.value = phrases[0] ?? '';
      return;
    }

    const current = phrases[phrase] ?? '';
    length += deleting ? -1 : 1;
    text.value = current.slice(0, length);

    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && length >= current.length) {
      deleting = true;
      delay = pause;
    } else if (deleting && length <= 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      delay = 400;
    }
    timer = window.setTimeout(tick, delay);
  };

  timer = window.setTimeout(tick, 0);
};

onMounted(start);
watch(() => [phrases, typeSpeed, deleteSpeed, pause], start);
onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<template>
  <component :is="as" class="cy-typewriter">
    <span class="cy-typewriter__sr">{{ phrases.join(' ') }}</span>
    <span class="cy-typewriter__text" aria-hidden="true">{{ text }}</span>
    <span class="cy-typewriter__caret" aria-hidden="true" />
  </component>
</template>
