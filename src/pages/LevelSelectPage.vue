<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { levels } from '../data/levels'
import { loadSaveData } from '../lib/storage'
import StarRating from '../components/ui/StarRating.vue'

const saveData = loadSaveData()

const levelItems = computed(() => {
  return levels.map((level, index) => {
    const progress = saveData.levelProgress[level.id]
    const prevId = index > 0 ? levels[index - 1]!.id : null
    const previousCompleted = index === 0 || (prevId !== null && !!saveData.levelProgress[prevId]?.completed)
    return {
      id: level.id,
      unlocked: previousCompleted,
      completed: !!progress?.completed,
      bestStars: (progress?.bestStars ?? 0) as 0 | 1 | 2 | 3,
    }
  })
})
</script>

<template>
  <div class="min-h-dvh px-4 py-6">
    <div class="flex items-center justify-between mb-8">
      <RouterLink to="/" class="neon-btn neon-btn--small">&larr;</RouterLink>
      <h1 class="font-display text-xl tracking-widest text-[var(--color-neon-cyan)] neon-text uppercase">
        Select Level
      </h1>
      <div class="w-10"></div>
    </div>

    <div class="grid grid-cols-3 md:grid-cols-5 gap-3 max-w-lg mx-auto">
      <RouterLink
        v-for="item in levelItems"
        :key="item.id"
        :to="item.unlocked ? `/play/${item.id}` : '#'"
        :class="[
          'glass flex flex-col items-center justify-center py-4 px-2 transition-all',
          item.unlocked ? 'hover:border-[var(--color-neon-cyan)]/40 cursor-pointer' : 'opacity-30 cursor-not-allowed pointer-events-none',
        ]"
      >
        <span class="font-display text-lg font-bold text-white/80 mb-1">{{ item.id }}</span>
        <StarRating :stars="item.bestStars" />
      </RouterLink>
    </div>
  </div>
</template>
