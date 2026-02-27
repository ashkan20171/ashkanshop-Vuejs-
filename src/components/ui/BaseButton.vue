<script setup>
defineProps({
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost
  size: { type: String, default: 'md' }, // sm | md | lg
  as: { type: [String, Object], default: 'button' },
  disabled: { type: Boolean, default: false },
})
</script>

<template>
  <component
    :is="as"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`]"
    :disabled="as === 'button' ? disabled : undefined"
    :aria-disabled="disabled ? 'true' : 'false'"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:.5rem;
  border-radius:14px;border:1px solid transparent;
  padding:.75rem 1rem;font-weight:700;line-height:1;
  transition:transform .08s ease, filter .2s ease, background-color .2s ease, border-color .2s ease;
  user-select:none;
}
.btn:active{ transform: translateY(1px); }
.btn--primary{ background: var(--c-primary); color: white; }
.btn--primary:hover{ filter: brightness(1.04); }
.btn--secondary{ background: var(--c-surface); border-color: var(--c-border); color: var(--c-text); }
.btn--secondary:hover{ background: color-mix(in oklab, var(--c-surface) 85%, var(--c-primary) 15%); }
.btn--ghost{ background: transparent; border-color: var(--c-border); color: var(--c-text); }
.btn--ghost:hover{ background: color-mix(in oklab, var(--c-surface) 88%, var(--c-primary) 12%); }
.btn--sm{ padding:.55rem .8rem; border-radius:12px; font-size:.92rem; }
.btn--md{ padding:.75rem 1rem; }
.btn--lg{ padding:.95rem 1.15rem; border-radius:16px; font-size:1.05rem; }
</style>
