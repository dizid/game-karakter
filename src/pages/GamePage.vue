<template>
  <div class="game-page bg-grid-pattern min-h-dvh flex flex-col" style="background-color: var(--color-grid-bg);">

    <!-- Top bar -->
    <header class="flex items-center justify-between px-4 pt-4 pb-2 shrink-0">
      <RouterLink to="/levels" class="neon-btn neon-btn--small" aria-label="Back to level select">
        &larr;
      </RouterLink>
      <span class="font-display text-sm tracking-widest text-white/60 uppercase">
        Level {{ routeLevel }}
      </span>
      <div class="w-10"></div>
    </header>

    <!-- Main grid area -->
    <main class="flex-1 flex flex-col items-center justify-center gap-4 px-4 py-2">
      <!-- Goal -->
      <div v-if="currentLevel" class="glass px-4 py-3 flex flex-col items-center">
        <p class="text-[10px] text-neon-cyan/60 text-center mb-2 font-display tracking-[0.2em] uppercase">
          Goal
        </p>
        <p v-if="isAllOff" class="text-sm text-white/80 font-display tracking-wider text-center">
          TURN ALL NODES <span class="text-[var(--color-neon-cyan)] neon-text">OFF</span>
        </p>
        <TargetGrid
          v-else
          :targetPattern="targetPattern"
          :nodeTypes="currentLevel.nodeTypes"
        />
      </div>

      <GameGrid
        v-if="currentLevel"
        :grid="currentGrid"
        :affectedCells="lastAffectedCells"
        :disabled="isAnimating || isComplete"
        :class="{ 'victory-grid': isComplete }"
        @node-click="handleNodeClick"
      />
      <div v-else class="text-white/40 font-display tracking-widest text-sm">
        LOADING...
      </div>
    </main>

    <!-- Move counter + controls -->
    <footer class="shrink-0 flex flex-col items-center gap-3 px-4 pb-6 pt-2">
      <MoveCounter
        v-if="currentLevel"
        :movesUsed="movesUsed"
        :par="par"
      />
      <GameControls
        :canUndo="canUndo"
        :isComplete="isComplete"
        :hintUsed="hintUsed"
        @undo="undo"
        @reset="reset"
        @hint="handleHint"
        @menu="goToMenu"
      />
    </footer>

    <!-- Tutorial overlay -->
    <Transition name="fade">
      <div
        v-if="currentTutorialStep"
        class="tutorial-overlay fixed inset-0 z-20 flex items-end justify-center pb-24 px-4"
        @click="advanceTutorial"
      >
        <div class="glass p-5 max-w-sm w-full text-center modal-enter">
          <p class="text-white/90 text-sm leading-relaxed mb-3">{{ currentTutorialStep.message }}</p>
          <p class="text-white/40 text-xs font-display tracking-widest uppercase animate-pulse">
            Tap to Continue
          </p>
        </div>
      </div>
    </Transition>

    <!-- Hint highlight overlay -->
    <Transition name="fade">
      <div
        v-if="hintCell"
        class="fixed inset-0 z-10 pointer-events-none flex items-center justify-center"
        aria-hidden="true"
      >
        <p class="glass px-4 py-2 text-[var(--color-neon-cyan)] font-display text-xs tracking-widest uppercase neon-text animate-pulse">
          Hint: Row {{ hintCell.row + 1 }}, Col {{ hintCell.col + 1 }}
        </p>
      </div>
    </Transition>

    <!-- Level complete modal -->
    <Transition name="fade">
      <div
        v-if="showCompleteModal"
        class="fixed inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      >
        <div class="glass p-8 max-w-sm w-full text-center modal-enter">
          <h2 class="font-display text-2xl font-bold neon-text-green text-[var(--color-neon-green)] tracking-widest mb-4">
            LEVEL COMPLETE!
          </h2>

          <StarRating :stars="starsEarned" :maxStars="3" />

          <p class="text-white/60 text-sm mt-4 mb-6 font-display tracking-wider">
            Moves: {{ movesUsed }} &nbsp;/&nbsp; Par: {{ par }}
          </p>

          <div class="flex flex-col gap-3">
            <button
              v-if="hasNextLevel"
              class="neon-btn w-full"
              @click="goToNextLevel"
            >
              NEXT LEVEL
            </button>
            <RouterLink to="/levels" class="neon-btn neon-btn--pink w-full text-center">
              LEVEL SELECT
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useGameState } from '../composables/useGameState'
import { levels } from '../data/levels'
import { saveLevelProgress } from '../lib/storage'
import GameGrid from '../components/game/GameGrid.vue'
import TargetGrid from '../components/game/TargetGrid.vue'
import MoveCounter from '../components/game/MoveCounter.vue'
import GameControls from '../components/game/GameControls.vue'
import StarRating from '../components/ui/StarRating.vue'

const route = useRoute()
const router = useRouter()

const {
  currentLevel, currentGrid, targetPattern,
  movesUsed, isComplete, starsEarned, hintUsed,
  isAnimating, lastAffectedCells,
  par, canUndo, currentTutorialStep,
  loadLevel, handleNodeClick, undo, reset, getHint, advanceTutorial,
} = useGameState()

const isAllOff = computed(() =>
  targetPattern.value.every(row => row.every(cell => cell === 'off'))
)

const hintCell = ref<{ row: number; col: number } | null>(null)
const showCompleteModal = ref(false)

const routeLevel = computed(() => Number(route.params.level))

const hasNextLevel = computed(() => {
  return routeLevel.value < levels.length
})

function loadLevelFromRoute() {
  showCompleteModal.value = false
  hintCell.value = null
  const levelNum = routeLevel.value
  const level = levels.find(l => l.id === levelNum)
  if (level) {
    loadLevel(level)
  }
}

onMounted(loadLevelFromRoute)
watch(routeLevel, loadLevelFromRoute)

watch(isComplete, (done) => {
  if (!done) return
  // Victory haptic pattern
  if (navigator.vibrate) {
    navigator.vibrate([50, 30, 100])
  }
  if (currentLevel.value) {
    saveLevelProgress(currentLevel.value.id, {
      completed: true,
      bestStars: starsEarned.value,
      bestMoves: movesUsed.value,
    })
  }
  setTimeout(() => {
    showCompleteModal.value = true
  }, 800)
})

function handleHint(): void {
  const cell = getHint()
  if (!cell) return
  hintCell.value = cell
  setTimeout(() => { hintCell.value = null }, 2500)
}

function goToMenu(): void {
  router.push({ name: 'menu' })
}

function goToNextLevel(): void {
  const next = routeLevel.value + 1
  router.push({ name: 'play', params: { level: next } })
}
</script>

<style scoped>
.game-page {
  overscroll-behavior: none;
}

.tutorial-overlay {
  background: rgba(0, 0, 0, 0.5);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
