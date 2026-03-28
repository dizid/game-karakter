import type { Level, NodeType } from '../types/game'
import { generateLevel } from '../lib/level-generator'

// L1: 4x4, normal only, par 2 (tutorial)
const level1 = generateLevel({
  id: 1,
  gridSize: { rows: 4, cols: 4 },
  nodeTypes: {},
  par: 2,
  seed: 101,
  tutorialSteps: [
    { message: 'Welcome to NEON GRID! Match the target pattern above.' },
    { message: 'Tap a node to toggle it and its neighbors.', requireAction: 'click_cell' },
    { message: 'Plan your moves — fewer moves = more stars!' },
  ],
})

// L2: 4x4, normal only, par 3 (tutorial)
const level2 = generateLevel({
  id: 2,
  gridSize: { rows: 4, cols: 4 },
  nodeTypes: {},
  par: 3,
  seed: 202,
  tutorialSteps: [
    { message: 'Some moves affect overlapping areas.', requireAction: 'click_cell' },
    { message: 'Use UNDO if you make a mistake — it\'s free!' },
  ],
})

// L3-5: 4x4, normal only
const level3 = generateLevel({ id: 3, gridSize: { rows: 4, cols: 4 }, nodeTypes: {}, par: 4, seed: 1001 })
const level4 = generateLevel({ id: 4, gridSize: { rows: 4, cols: 4 }, nodeTypes: {}, par: 4, seed: 2002 })
const level5 = generateLevel({ id: 5, gridSize: { rows: 4, cols: 4 }, nodeTypes: {}, par: 5, seed: 3003 })

// L6-7: 5x5, normal + amplifier
const level6 = generateLevel({
  id: 6, gridSize: { rows: 5, cols: 5 }, par: 4, seed: 4004,
  nodeTypes: { '1,1': 'amplifier', '3,3': 'amplifier', '2,4': 'amplifier' } as Record<string, NodeType>,
})
const level7 = generateLevel({
  id: 7, gridSize: { rows: 5, cols: 5 }, par: 6, seed: 5005,
  nodeTypes: { '0,2': 'amplifier', '2,0': 'amplifier', '4,2': 'amplifier' } as Record<string, NodeType>,
})

// L8-9: 5x5, amplifier + shield
const level8 = generateLevel({
  id: 8, gridSize: { rows: 5, cols: 5 }, par: 5, seed: 6006,
  nodeTypes: { '0,0': 'shield', '4,4': 'shield', '1,3': 'amplifier', '3,1': 'amplifier' } as Record<string, NodeType>,
})
const level9 = generateLevel({
  id: 9, gridSize: { rows: 5, cols: 5 }, par: 7, seed: 7007,
  nodeTypes: { '0,4': 'shield', '2,2': 'shield', '4,0': 'amplifier', '1,1': 'amplifier' } as Record<string, NodeType>,
})

// L10: 5x5, all except pulse
const level10 = generateLevel({
  id: 10, gridSize: { rows: 5, cols: 5 }, par: 6, seed: 8008,
  nodeTypes: { '0,2': 'amplifier', '2,4': 'amplifier', '4,0': 'shield', '1,3': 'shield', '3,1': 'amplifier' } as Record<string, NodeType>,
})

// L11-12: 6x6, normal + amplifier + shield
const level11 = generateLevel({
  id: 11, gridSize: { rows: 6, cols: 6 }, par: 6, seed: 9009,
  nodeTypes: { '1,1': 'amplifier', '1,4': 'amplifier', '4,1': 'shield', '4,4': 'shield', '0,3': 'amplifier' } as Record<string, NodeType>,
})
const level12 = generateLevel({
  id: 12, gridSize: { rows: 6, cols: 6 }, par: 8, seed: 10010,
  nodeTypes: { '0,0': 'shield', '0,5': 'shield', '5,0': 'amplifier', '5,5': 'amplifier', '2,3': 'shield', '3,2': 'amplifier' } as Record<string, NodeType>,
})

// L13-14: 6x6, + pulse
const level13 = generateLevel({
  id: 13, gridSize: { rows: 6, cols: 6 }, par: 7, seed: 11011,
  nodeTypes: { '1,2': 'pulse', '4,3': 'pulse', '0,5': 'amplifier', '5,0': 'amplifier', '2,4': 'shield' } as Record<string, NodeType>,
})
const level14 = generateLevel({
  id: 14, gridSize: { rows: 6, cols: 6 }, par: 9, seed: 12012,
  nodeTypes: { '0,1': 'pulse', '1,4': 'pulse', '3,0': 'pulse', '5,5': 'amplifier', '2,3': 'shield', '4,2': 'shield' } as Record<string, NodeType>,
})

// L15: 6x6, all types
const level15 = generateLevel({
  id: 15, gridSize: { rows: 6, cols: 6 }, par: 9, seed: 13013,
  nodeTypes: { '0,0': 'pulse', '0,5': 'amplifier', '5,0': 'amplifier', '5,5': 'pulse', '1,2': 'shield', '2,1': 'shield', '3,4': 'pulse', '4,3': 'amplifier' } as Record<string, NodeType>,
})

export const levels: Level[] = [
  level1, level2, level3, level4, level5,
  level6, level7, level8, level9, level10,
  level11, level12, level13, level14, level15,
]
