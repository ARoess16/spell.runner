<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { StartGame } from '@/game/main'
import { EventBus } from '@/game/EventBus'
import type Phaser from 'phaser'

const game = ref<Phaser.Game>()
const scene = ref<Phaser.Scene>()

const emit = defineEmits<{
  (e: 'current-active-scene', scene: Phaser.Scene): void
}>()

onMounted(() => {
  game.value = StartGame('game-container')

  EventBus.on('current-scene-ready', (currentScene: Phaser.Scene) => {
    scene.value = currentScene
    emit('current-active-scene', currentScene)
  })
})

onUnmounted(() => {
  if (game.value) {
    game.value.destroy(true)
    game.value = undefined
  }
})

defineExpose({ game, scene })
</script>

<template>
  <div id="game-container" />
</template>
