<template>
  <div class="sk card">
    <div class="img"></div>
    <div class="p">
      <div class="l w80"></div>
      <div class="l w55"></div>
      <div class="l w35"></div>
    </div>
  </div>
</template>

<style scoped>
.card{ border:1px solid var(--c-border); border-radius: 20px; overflow:hidden; background: var(--c-surface); }
.img{ height: 170px; }
.p{ padding: 12px; display:grid; gap: 8px; }
.l{ height: 12px; border-radius: 999px; }
.w80{ width: 80%; } .w55{ width: 55%; } .w35{ width: 35%; }
.sk .img, .sk .l{
  background: linear-gradient(90deg, rgba(127,127,127,.15), rgba(127,127,127,.28), rgba(127,127,127,.15));
  background-size: 220% 100%;
  animation: sh 1.2s ease-in-out infinite;
}
@keyframes sh{
  0%{ background-position: 0% 0; }
  100%{ background-position: -200% 0; }
}
</style>
