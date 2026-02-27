<template>
  <div class="stepper" role="group" :aria-label="label">
    <button class="btn" type="button" @click="dec" aria-label="-">−</button>
    <input class="input" type="number" min="1" :value="modelValue" @input="onInput" />
    <button class="btn" type="button" @click="inc" aria-label="+">+</button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Number, default: 1 },
  label: { type: String, default: 'Quantity' }
})
const emit = defineEmits(['update:modelValue'])

function inc(){ emit('update:modelValue', (props.modelValue || 1) + 1) }
function dec(){ emit('update:modelValue', Math.max(1, (props.modelValue || 1) - 1)) }
function onInput(e){
  const n = Math.max(1, Number(e.target.value) || 1)
  emit('update:modelValue', n)
}
</script>

<style scoped>
.stepper{ display:flex; align-items:center; gap:8px; }
.btn{ width:34px; height:34px; border-radius:12px; border:1px solid var(--c-border); background: var(--c-card); color: var(--c-text); cursor:pointer; }
.btn:hover{ border-color: color-mix(in srgb, var(--c-accent) 35%, var(--c-border)); }
.input{ width:64px; height:34px; border-radius:12px; border:1px solid var(--c-border); background: var(--c-card); color: var(--c-text); text-align:center; }
</style>
