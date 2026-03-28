<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  movesUsed: number
  par: number
}>()

const colorClass = computed(() => {
  if (props.movesUsed <= props.par) return 'text-[var(--color-neon-green)]'
  if (props.movesUsed <= props.par + 3) return 'text-yellow-400'
  return 'text-[var(--color-neon-red)]'
})
</script>

<template>
  <div class="glass px-5 py-2 text-center">
    <span class="font-display text-xs tracking-widest text-white/50 uppercase">Moves </span>
    <span :class="['font-display text-sm tracking-wider font-bold', colorClass]">
      {{ movesUsed }}
    </span>
    <span class="font-display text-xs tracking-widest text-white/30"> / {{ par }}</span>
  </div>
</template>
