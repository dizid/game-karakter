<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-dvh flex flex-col items-center justify-center px-4 relative overflow-hidden">
    <!-- Animated background glow -->
    <div class="menu-glow" aria-hidden="true"></div>

    <h1 class="font-display text-5xl md:text-7xl font-black tracking-wider text-[var(--color-neon-cyan)] neon-text mb-3 relative z-10">
      NEON GRID
    </h1>
    <p class="text-sm tracking-[0.3em] text-white/30 uppercase mb-16 relative z-10">
      A Puzzle of Light
    </p>

    <div class="flex flex-col gap-4 w-full max-w-xs relative z-10">
      <RouterLink to="/levels" class="neon-btn w-full text-center">
        PLAY
      </RouterLink>
      <RouterLink to="/help" class="neon-btn neon-btn--pink w-full text-center">
        HOW TO PLAY
      </RouterLink>
    </div>

    <p class="absolute bottom-6 text-xs text-white/15">v1.0</p>
  </div>
</template>

<style scoped>
.menu-glow {
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 255, 245, 0.08) 0%, transparent 70%);
  animation: glow-drift 8s ease-in-out infinite alternate;
  pointer-events: none;
}

@keyframes glow-drift {
  0% { transform: translate(-50%, -30%) scale(1); }
  100% { transform: translate(50%, 30%) scale(1.3); }
}
</style>
