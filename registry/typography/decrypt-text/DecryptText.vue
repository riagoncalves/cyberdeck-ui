<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import './decrypt-text.css';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/';

const scramble = (text: string) =>
  [...text].map((c) => (c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');

const { text, speed = 35 } = defineProps<{
  text: string;
  /** Milliseconds per revealed character. */
  speed?: number;
}>();

const count = ref(0);
const noise = ref('');
let timer: ReturnType<typeof setInterval> | undefined;

const play = () => {
  clearInterval(timer);
  // With reduced motion, the first tick reveals everything.
  const step = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 1;

  let next = 0;
  timer = setInterval(() => {
    next = Math.min(text.length, next + step);
    count.value = next;
    noise.value = scramble(text.slice(next));
    if (next >= text.length) clearInterval(timer);
  }, speed);
};

onMounted(play);
watch(() => [text, speed], play);
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <p class="cy-decrypt" @mouseenter="play">
    <span class="cy-sr-only">{{ text }}</span>
    <span aria-hidden="true">{{ text.slice(0, count) }}<span class="cy-decrypt__noise">{{ noise }}</span></span>
  </p>
</template>
