<script setup lang="ts">
const props = withDefaults(defineProps<{
  stars: 0 | 1 | 2 | 3
  maxStars?: number
}>(), {
  maxStars: 3,
})
</script>

<template>
  <div class="flex items-center justify-center gap-1">
    <span
      v-for="i in maxStars"
      :key="i"
      :class="['star', i <= stars ? 'star--filled' : '']"
    >
      &#9733;
    </span>
  </div>
</template>
