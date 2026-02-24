<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import PhaserGame from './PhaserGame.vue'
import HudOverlay from './components/HudOverlay.vue'
import MainMenuScreen from './components/MainMenuScreen.vue'
import GameOverScreen from './components/GameOverScreen.vue'
import PauseMenu from './components/PauseMenu.vue'
import { EventBus } from '@/game/EventBus'
import { GAME_WIDTH, GAME_HEIGHT } from '@/game/data/gameConstants'

const store = useGameStore()
const { gameState } = storeToRefs(store)

const overlayStyle = ref({
  width: GAME_WIDTH + 'px',
  height: GAME_HEIGHT + 'px',
  top: '0px',
  left: '0px',
})

function updateOverlayPosition() {
  const canvas = document.querySelector('#game-container canvas') as HTMLCanvasElement | null
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  overlayStyle.value = {
    width: rect.width + 'px',
    height: rect.height + 'px',
    top: rect.top + 'px',
    left: rect.left + 'px',
  }
}

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  // Wait a tick for the canvas to be created, then track its size
  setTimeout(() => {
    updateOverlayPosition()
    // Watch for window resizes
    window.addEventListener('resize', updateOverlayPosition)
    // Also watch the game container for layout changes
    const container = document.querySelector('#game-container')
    if (container) {
      resizeObserver = new ResizeObserver(updateOverlayPosition)
      resizeObserver.observe(container)
    }
  }, 100)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateOverlayPosition)
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
})

function onSceneReady(_scene: Phaser.Scene) {
  // Canvas may have just been created/resized
  setTimeout(updateOverlayPosition, 50)
}

function togglePause() {
  if (gameState.value === 'playing') {
    EventBus.emit('pause-game')
  } else if (gameState.value === 'paused') {
    EventBus.emit('resume-game')
  }
}
</script>

<template>
  <div id="app-container">
    <PhaserGame @current-active-scene="onSceneReady" />

    <div class="ui-overlay" :style="overlayStyle">
      <HudOverlay v-if="gameState === 'playing' || gameState === 'paused'" />

      <button
        v-if="gameState === 'playing'"
        class="pause-btn"
        @click="togglePause"
      >
        II
      </button>

      <MainMenuScreen v-if="gameState === 'menu'" />
      <GameOverScreen v-if="gameState === 'gameover'" />
      <PauseMenu v-if="gameState === 'paused'" />
    </div>
  </div>
</template>

<style scoped>
#app-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.ui-overlay {
  position: fixed;
  pointer-events: none;
  z-index: 10;
}

.ui-overlay > * {
  pointer-events: auto;
}

.pause-btn {
  position: absolute;
  top: 8px;
  right: 12px;
  z-index: 15;
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  font-family: 'Segoe UI', Arial, sans-serif;
}

.pause-btn:hover {
  background: rgba(0, 0, 0, 0.6);
}
</style>
