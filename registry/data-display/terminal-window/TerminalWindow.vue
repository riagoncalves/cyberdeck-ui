<script setup lang="ts">
import './terminal-window.css';

type LineKind = 'command' | 'output' | 'ok' | 'warn' | 'error';

export interface TerminalLine {
  kind: LineKind;
  text: string;
}

const CLASS_FOR: Partial<Record<LineKind, string>> = {
  ok: 'cy-terminal__ok',
  warn: 'cy-terminal__warn',
  error: 'cy-terminal__error',
};

const { title = 'root@deck:~', lines, cursor = true } = defineProps<{
  title?: string;
  lines: TerminalLine[];
  /** Show a blinking cursor on a final empty prompt. */
  cursor?: boolean;
}>();
</script>

<template>
  <div class="cy-terminal">
    <div class="cy-terminal__bar">
      <span class="cy-terminal__dots" aria-hidden="true"><i /><i /><i /></span>
      <span class="cy-terminal__title">{{ title }}</span>
    </div>
    <!-- Whitespace inside <pre> is shown, so the lines below stay unbroken. -->
    <pre class="cy-terminal__body"><code><template v-for="(line, i) in lines" :key="i"><span v-if="line.kind === 'command'" class="cy-terminal__prompt">$ </span><span :class="CLASS_FOR[line.kind]">{{ line.text }}</span>{{ '\n' }}</template><template v-if="cursor"><span class="cy-terminal__prompt">$ </span><span class="cy-terminal__cursor" /></template></code></pre>
  </div>
</template>
