<script setup lang="ts">
</script>

<template>
  <div class="min-h-dvh bg-grid-bg bg-grid-pattern">
    <router-view v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </router-view>
  </div>
</template>
