<script setup lang="ts">
import { computed } from 'vue'
import type { NodeState, NodeType, GridNode } from '../../types/game'
import GameNode from './GameNode.vue'

const props = defineProps<{
  targetPattern: NodeState[][]
  nodeTypes: Record<string, NodeType>
}>()

const nodes = computed<GridNode[][]>(() => {
  return props.targetPattern.map((row, r) =>
    row.map((state, c) => ({
      row: r,
      col: c,
      type: props.nodeTypes[`${r},${c}`] ?? 'normal',
      state,
      shieldActive: false,
    } satisfies GridNode))
  )
})

const cols = computed(() => props.targetPattern[0]?.length ?? 0)
</script>

<template>
  <div>
    <div
      class="w-64"
      :style="{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: '4px',
      }"
    >
      <GameNode
        v-for="node in nodes.flat()"
        :key="`target-${node.row}-${node.col}`"
        :node="node"
        :is-target="true"
        :is-affected="false"
        :delay="0"
      />
    </div>
  </div>
</template>
