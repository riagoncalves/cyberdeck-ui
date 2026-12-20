<script lang="ts" module>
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
</script>

<script lang="ts">
  import './terminal-window.css';

  interface Props {
    title?: string;
    lines: TerminalLine[];
    /** Show a blinking cursor on a final empty prompt. */
    cursor?: boolean;
  }

  let { title = 'root@deck:~', lines, cursor = true }: Props = $props();
</script>

<div class="cy-terminal">
  <div class="cy-terminal__bar">
    <span class="cy-terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="cy-terminal__title">{title}</span>
  </div>
  <!-- Whitespace inside <pre> is shown, so the lines below stay unbroken. -->
  <pre class="cy-terminal__body"><code>{#each lines as line, i (i)}{#if line.kind === 'command'}<span class="cy-terminal__prompt">$ </span>{/if}<span class={CLASS_FOR[line.kind]}>{line.text}</span>{'\n'}{/each}{#if cursor}<span class="cy-terminal__prompt">$ </span><span class="cy-terminal__cursor"></span>{/if}</code></pre>
</div>
