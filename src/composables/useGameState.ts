import { ref, computed, type Ref, type ComputedRef } from 'vue'
import type { GridNode, Level, NodeState, TutorialStep } from '../types/game'
import { activateNode, calculateStars, checkWin, cloneGrid, createGrid } from '../lib/grid-engine'
import { findNextMove } from '../lib/solver'

export function useGameState() {
  const currentLevel: Ref<Level | null> = ref(null)
  const currentGrid: Ref<GridNode[][]> = ref([])
  const targetPattern: Ref<NodeState[][]> = ref([])
  const moveHistory: Ref<GridNode[][][]> = ref([])
  const movesUsed: Ref<number> = ref(0)
  const isComplete: Ref<boolean> = ref(false)
  const starsEarned: Ref<0 | 1 | 2 | 3> = ref(0)
  const hintUsed: Ref<boolean> = ref(false)
  const tutorialStep: Ref<number> = ref(-1)
  const isAnimating: Ref<boolean> = ref(false)
  const lastAffectedCells: Ref<{ row: number; col: number }[]> = ref([])

  const par: ComputedRef<number> = computed(() => currentLevel.value?.par ?? 0)
  const canUndo: ComputedRef<boolean> = computed(() => moveHistory.value.length > 0)

  const currentTutorialStep: ComputedRef<TutorialStep | null> = computed(() => {
    const level = currentLevel.value
    if (!level?.tutorialSteps) return null
    const step = tutorialStep.value
    if (step < 0 || step >= level.tutorialSteps.length) return null
    return level.tutorialSteps[step] ?? null
  })

  function loadLevel(level: Level): void {
    currentLevel.value = level
    currentGrid.value = createGrid(level.gridSize, level.nodeTypes, level.initialPattern)
    targetPattern.value = level.targetPattern
    moveHistory.value = []
    movesUsed.value = 0
    isComplete.value = false
    starsEarned.value = 0
    hintUsed.value = false
    lastAffectedCells.value = []
    isAnimating.value = false
    tutorialStep.value = level.tutorialSteps && level.tutorialSteps.length > 0 ? 0 : -1
  }

  function handleNodeClick(row: number, col: number): void {
    if (isAnimating.value || isComplete.value) return

    moveHistory.value = [...moveHistory.value, cloneGrid(currentGrid.value)]

    const result = activateNode(currentGrid.value, row, col)
    currentGrid.value = result.newGrid
    lastAffectedCells.value = result.affectedCells

    const delay = Math.min(result.affectedCells.length * 120, 600)
    isAnimating.value = true
    setTimeout(() => {
      isAnimating.value = false
    }, delay)

    movesUsed.value += 1

    if (tutorialStep.value >= 0) {
      const step = currentTutorialStep.value
      if (step?.requireAction === 'click_cell') {
        advanceTutorial()
      }
    }

    if (checkWin(currentGrid.value, targetPattern.value)) {
      isComplete.value = true
      starsEarned.value = calculateStars(movesUsed.value, par.value)
    }
  }

  function undo(): void {
    if (moveHistory.value.length === 0) return
    const history = [...moveHistory.value]
    const previousGrid = history.pop()!
    moveHistory.value = history
    currentGrid.value = previousGrid
    movesUsed.value = Math.max(0, movesUsed.value - 1)
    lastAffectedCells.value = []
    isComplete.value = false

    if (tutorialStep.value >= 0) {
      const step = currentTutorialStep.value
      if (step?.requireAction === 'click_undo') {
        advanceTutorial()
      }
    }
  }

  function reset(): void {
    if (!currentLevel.value) return
    loadLevel(currentLevel.value)
  }

  function getHint(): { row: number; col: number } | null {
    if (!currentLevel.value) return null
    const hint = findNextMove(
      currentGrid.value,
      targetPattern.value,
      currentLevel.value.gridSize,
      currentLevel.value.nodeTypes
    )
    if (hint) {
      hintUsed.value = true
      if (tutorialStep.value >= 0) {
        const step = currentTutorialStep.value
        if (step?.requireAction === 'click_hint') {
          advanceTutorial()
        }
      }
    }
    return hint
  }

  function advanceTutorial(): void {
    if (!currentLevel.value?.tutorialSteps) return
    const next = tutorialStep.value + 1
    tutorialStep.value = next >= currentLevel.value.tutorialSteps.length ? -1 : next
  }

  return {
    currentLevel, currentGrid, targetPattern, moveHistory,
    movesUsed, isComplete, starsEarned, hintUsed,
    tutorialStep, isAnimating, lastAffectedCells,
    par, canUndo, currentTutorialStep,
    loadLevel, handleNodeClick, undo, reset, getHint, advanceTutorial,
  }
}
