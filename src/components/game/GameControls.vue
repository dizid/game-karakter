<script setup lang="ts">
defineProps<{
  canUndo: boolean
  isComplete: boolean
  hintUsed: boolean
}>()

const emit = defineEmits<{
  undo: []
  reset: []
  hint: []
  menu: []
}>()

function handleReset(): void {
  if (confirm('Reset level?')) {
    emit('reset')
  }
}
</script>

<template>
  <div class="grid grid-cols-4 gap-2 w-full max-w-sm">
    <button
      class="neon-btn neon-btn--small"
      :disabled="!canUndo || isComplete"
      :class="{ 'opacity-30 cursor-not-allowed': !canUndo || isComplete }"
      @click="emit('undo')"
    >
      UNDO
    </button>
    <button
      class="neon-btn neon-btn--small"
      :disabled="hintUsed || isComplete"
      :class="{ 'opacity-30 cursor-not-allowed': hintUsed || isComplete }"
      @click="emit('hint')"
    >
      {{ hintUsed ? 'USED' : 'HINT' }}
    </button>
    <button
      class="neon-btn neon-btn--small"
      @click="handleReset"
    >
      RESET
    </button>
    <button
      class="neon-btn neon-btn--small neon-btn--pink"
      @click="emit('menu')"
    >
      MENU
    </button>
  </div>
</template>
