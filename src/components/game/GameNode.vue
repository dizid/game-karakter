<script setup lang="ts">
import type { GridNode } from '../../types/game'

const props = defineProps<{
  node: GridNode
  isTarget?: boolean
  isAffected?: boolean
  delay?: number
}>()

const emit = defineEmits<{
  click: []
}>()

const SYMBOLS: Record<string, { on: string; off: string }> = {
  normal:    { on: '●', off: '○' },
  amplifier: { on: '▲', off: '△' },
  shield:    { on: '■', off: '□' },
  pulse:     { on: '◆', off: '◇' },
}

function getSymbol(): string {
  const syms = SYMBOLS[props.node.type] ?? { on: '●', off: '○' }
  return props.node.state === 'on' ? syms.on : syms.off
}

function getClasses(): Record<string, boolean> {
  return {
    'game-node': true,
    [`game-node--${props.node.type}`]: true,
    'game-node--on': props.node.state === 'on',
    'game-node--off': props.node.state === 'off',
    'game-node--target': !!props.isTarget,
    'game-node--shield-active': props.node.type === 'shield' && props.node.shieldActive,
    'node-flash': !!props.isAffected,
    'cursor-default': !!props.isTarget,
    'pointer-events-none': !!props.isTarget,
  }
}

function handleClick(): void {
  if (!props.isTarget) {
    // Haptic feedback on mobile
    if (navigator.vibrate) {
      navigator.vibrate(15)
    }
    emit('click')
  }
}
</script>

<template>
  <div
    :class="getClasses()"
    :style="isAffected && delay ? { animationDelay: `${delay}ms` } : {}"
    :role="isTarget ? 'img' : 'button'"
    :tabindex="isTarget ? -1 : 0"
    :aria-label="`${node.type} node, ${node.state}`"
    @click="handleClick"
    @keydown.enter="handleClick"
    @keydown.space.prevent="handleClick"
  >
    {{ getSymbol() }}
  </div>
</template>
