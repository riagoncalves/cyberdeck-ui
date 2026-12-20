<script lang="ts">
import { ref } from 'vue';

interface Toast {
  id: number;
  message: string;
}

const toasts = ref<Toast[]>([]);
let nextId = 0;

const dismiss = (id: number) => {
  toasts.value = toasts.value.filter((toast) => toast.id !== id);
};

/** Show a toast from anywhere: import { toast } from './Toast.vue'. */
export function toast(message: string, duration = 4000) {
  const id = nextId++;
  toasts.value = [...toasts.value, { id, message }];
  setTimeout(() => dismiss(id), duration);
}
</script>

<script setup lang="ts">
import './toast.css';

// Render <Toast /> once, near the root of your app.
</script>

<template>
  <div class="cy-toast-region" aria-live="polite">
    <div v-for="item in toasts" :key="item.id" class="cy-toast">
      <span class="cy-toast__tag">[OK]</span>
      <span>{{ item.message }}</span>
      <button type="button" class="cy-toast__close" aria-label="Dismiss" @click="dismiss(item.id)">✕</button>
    </div>
  </div>
</template>
