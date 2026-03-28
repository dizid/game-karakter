<script setup lang="ts">
import { computed } from 'vue'
import type { GridNode } from '../../types/game'
import GameNode from './GameNode.vue'

const props = defineProps<{
  grid: GridNode[][]
  affectedCells: { row: number; col: number }[]
  disabled: boolean
}>()

const emit = defineEmits<{
  'node-click': [row: number, col: number]
}>()

const cols = computed(() => props.grid[0]?.length ?? 0)

const maxWidthClass = computed(() => {
  if (cols.value <= 4) return 'max-w-xs'
  if (cols.value <= 5) return 'max-w-sm'
  return 'max-w-md'
})

function isAffected(row: number, col: number): boolean {
  return props.affectedCells.some(c => c.row === row && c.col === col)
}

function getDelay(row: number, col: number): number {
  const index = props.affectedCells.findIndex(c => c.row === row && c.col === col)
  return index >= 0 ? index * 80 : 0
}

function handleNodeClick(row: number, col: number): void {
  if (!props.disabled) {
    emit('node-click', row, col)
  }
}
</script>

<template>
  <div :class="['w-full mx-auto p-2', maxWidthClass]">
    <div
      :style="{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: '8px',
      }"
    >
      <GameNode
        v-for="node in grid.flat()"
        :key="`${node.row}-${node.col}`"
        :node="node"
        :is-affected="isAffected(node.row, node.col)"
        :delay="getDelay(node.row, node.col)"
        :is-target="false"
        @click="handleNodeClick(node.row, node.col)"
      />
    </div>
  </div>
</template>
