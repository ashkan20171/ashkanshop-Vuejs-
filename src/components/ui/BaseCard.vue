<template>
  <div class="card">
    <slot />
  </div>
</template>

<style scoped>
.card{
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 18px;
  box-shadow: var(--shadow-soft);
}
</style>
