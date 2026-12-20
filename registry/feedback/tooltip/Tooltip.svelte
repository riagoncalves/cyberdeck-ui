<script lang="ts">
  import './tooltip.css';

  interface Props {
    /** The trigger's text. */
    label: string;
    /** What the tooltip says. */
    content: string;
  }

  let { label, content }: Props = $props();

  const id = $props.id();
</script>

<span class="cy-tooltip">
  <button type="button" class="cy-tooltip__trigger" aria-describedby={id}>{label}</button>
  <span {id} class="cy-tooltip__bubble" role="tooltip">{content}</span>
</span>
