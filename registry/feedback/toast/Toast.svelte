<script lang="ts" module>
  interface Toast {
    id: number;
    message: string;
  }

  let toasts = $state<Toast[]>([]);
  let nextId = 0;

  function dismiss(id: number) {
    toasts = toasts.filter((toast) => toast.id !== id);
  }

  /** Show a toast from anywhere: import { toast } from './Toast.svelte'. */
  export function toast(message: string, duration = 4000) {
    const id = nextId++;
    toasts.push({ id, message });
    setTimeout(() => dismiss(id), duration);
  }
</script>

<script lang="ts">
  import './toast.css';

  // Render <Toast /> once, near the root of your app.
</script>

<div class="cy-toast-region" aria-live="polite">
  {#each toasts as item (item.id)}
    <div class="cy-toast">
      <span class="cy-toast__tag">[OK]</span>
      <span>{item.message}</span>
      <button type="button" class="cy-toast__close" aria-label="Dismiss" onclick={() => dismiss(item.id)}>✕</button>
    </div>
  {/each}
</div>
