<script lang="ts">
  import './stepper.css';

  interface Props {
    steps: string[];
    /** Zero-based index of the current step. Earlier steps show as completed. */
    current: number;
    label?: string;
  }

  let { steps, current, label = 'Progress' }: Props = $props();

  const stateOf = (index: number) => (index < current ? 'complete' : index === current ? 'current' : undefined);
</script>

<nav aria-label={label}>
  <ol class="cy-stepper">
    {#each steps as step, index (step)}
      <li class="cy-stepper__step" data-state={stateOf(index)} aria-current={index === current ? 'step' : undefined}>
        <span class="cy-stepper__marker" aria-hidden="true"></span>
        <span class="cy-stepper__label">{step}{#if index < current}<span class="cy-stepper__sr">{' (completed)'}</span>{/if}</span>
      </li>
    {/each}
  </ol>
</nav>
