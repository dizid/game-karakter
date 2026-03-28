<script setup lang="ts">
import { RouterLink } from 'vue-router'
import StarRating from '../components/ui/StarRating.vue'
</script>

<template>
  <div class="min-h-dvh px-4 py-6 max-w-2xl mx-auto">
    <div class="flex items-center justify-between mb-8">
      <RouterLink to="/" class="neon-btn neon-btn--small">&larr;</RouterLink>
      <h1 class="font-display text-xl tracking-widest text-[var(--color-neon-cyan)] neon-text uppercase">
        How to Play
      </h1>
      <div class="w-10"></div>
    </div>

    <!-- THE GOAL -->
    <section class="glass p-6 mb-6">
      <h2 class="font-display text-sm tracking-widest text-[var(--color-neon-cyan)] mb-3 uppercase">The Goal</h2>
      <p class="text-white/70 text-sm leading-relaxed">
        Match the target pattern shown above the grid. Toggle nodes ON or OFF until your grid matches the target exactly.
      </p>
    </section>

    <!-- NODE TYPES -->
    <section class="glass p-6 mb-6">
      <h2 class="font-display text-sm tracking-widest text-[var(--color-neon-cyan)] mb-4 uppercase">Node Types</h2>

      <div class="space-y-4">
        <div class="flex items-start gap-3">
          <span class="text-2xl text-[var(--color-neon-cyan)] shrink-0 w-8 text-center">●</span>
          <div>
            <p class="text-white/90 text-sm font-semibold mb-1">Normal</p>
            <p class="text-white/50 text-xs">Toggles itself and adjacent nodes (up, down, left, right)</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <span class="text-2xl text-[var(--color-neon-orange)] shrink-0 w-8 text-center">▲</span>
          <div>
            <p class="text-white/90 text-sm font-semibold mb-1">Amplifier</p>
            <p class="text-white/50 text-xs">Toggles a wider area — reaches two cells deep in each direction</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <span class="text-2xl text-[var(--color-neon-purple)] shrink-0 w-8 text-center">■</span>
          <div>
            <p class="text-white/90 text-sm font-semibold mb-1">Shield</p>
            <p class="text-white/50 text-xs">Absorbs the first activation without toggling. After that, works like a normal node.</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <span class="text-2xl text-[var(--color-neon-green)] shrink-0 w-8 text-center">◆</span>
          <div>
            <p class="text-white/90 text-sm font-semibold mb-1">Pulse</p>
            <p class="text-white/50 text-xs">Toggles itself and diagonal neighbors</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTROLS -->
    <section class="glass p-6 mb-6">
      <h2 class="font-display text-sm tracking-widest text-[var(--color-neon-cyan)] mb-3 uppercase">Controls</h2>
      <ul class="space-y-2 text-sm text-white/60">
        <li><span class="text-white/90 font-semibold">UNDO</span> — Take back your last move (free, unlimited)</li>
        <li><span class="text-white/90 font-semibold">HINT</span> — Shows the next best move (one free hint per level)</li>
        <li><span class="text-white/90 font-semibold">RESET</span> — Start the level over from scratch</li>
      </ul>
    </section>

    <!-- STAR RATING -->
    <section class="glass p-6 mb-6">
      <h2 class="font-display text-sm tracking-widest text-[var(--color-neon-cyan)] mb-3 uppercase">Star Rating</h2>
      <div class="space-y-3">
        <div class="flex items-center gap-3">
          <StarRating :stars="3" />
          <span class="text-white/60 text-xs">Complete at or under par (optimal moves)</span>
        </div>
        <div class="flex items-center gap-3">
          <StarRating :stars="2" />
          <span class="text-white/60 text-xs">Complete within 3 moves of par</span>
        </div>
        <div class="flex items-center gap-3">
          <StarRating :stars="1" />
          <span class="text-white/60 text-xs">Complete the level</span>
        </div>
      </div>
    </section>

    <!-- TIPS -->
    <section class="glass p-6 mb-6">
      <h2 class="font-display text-sm tracking-widest text-[var(--color-neon-cyan)] mb-3 uppercase">Tips</h2>
      <ul class="space-y-2 text-sm text-white/60 list-disc list-inside">
        <li>Start by understanding which nodes affect which neighbors</li>
        <li>Work from corners and edges inward</li>
        <li>Use undo freely — experimenting is the best way to learn</li>
        <li>Shield nodes need two taps: one to break the shield, one to toggle</li>
        <li>Amplifier nodes reach further — use them strategically</li>
      </ul>
    </section>
  </div>
</template>
