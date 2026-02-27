<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
  name: { type: String, default: '' },
  autocomplete: { type: String, default: '' },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <label class="field">
    <span v-if="label" class="field__label">{{ label }}</span>
    <input
      class="field__control"
      :class="{ 'field__control--error': !!error }"
      :type="type"
      :name="name"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="error" class="field__error">{{ error }}</span>
  </label>
</template>

<style scoped>
.field{ display:grid; gap:.4rem; }
.field__label{ font-weight:700; color: var(--c-text); opacity:.9; }
.field__control{
  width:100%;
  background: color-mix(in oklab, var(--c-surface) 92%, var(--c-bg) 8%);
  border: 1px solid var(--c-border);
  border-radius: 14px;
  padding: .75rem .9rem;
  color: var(--c-text);
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}
.field__control:focus{
  border-color: color-mix(in oklab, var(--c-primary) 70%, var(--c-border) 30%);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--c-primary) 18%, transparent);
}
.field__control--error{ border-color: color-mix(in oklab, var(--c-danger) 70%, var(--c-border) 30%); }
.field__error{ color: var(--c-danger); font-size:.9rem; }
</style>
