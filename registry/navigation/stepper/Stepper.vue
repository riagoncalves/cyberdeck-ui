<script setup lang="ts">
import './stepper.css';

const { steps, current, label = 'Progress' } = defineProps<{
  steps: string[];
  /** Zero-based index of the current step. Earlier steps show as completed. */
  current: number;
  label?: string;
}>();

const stateOf = (index: number) => (index < current ? 'complete' : index === current ? 'current' : undefined);
</script>

<template>
  <nav :aria-label="label">
    <ol class="cy-stepper">
      <li
        v-for="(step, index) in steps"
        :key="step"
        class="cy-stepper__step"
        :data-state="stateOf(index)"
        :aria-current="index === current ? 'step' : undefined"
      >
        <span class="cy-stepper__marker" aria-hidden="true" />
        <span class="cy-stepper__label">{{ step }}<span v-if="index < current" class="cy-stepper__sr"> (completed)</span></span>
      </li>
    </ol>
  </nav>
</template>
