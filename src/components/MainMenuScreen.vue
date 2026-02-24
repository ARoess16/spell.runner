<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores/gameStore'
import { EventBus } from '@/game/EventBus'

const store = useGameStore()
const { highScore } = storeToRefs(store)

function startGame() {
  EventBus.emit('start-game')
}
</script>

<template>
  <div class="menu-overlay">
    <div class="menu-content">
      <h1 class="title">Spell Runner</h1>
      <p class="tagline">You finally found the REAL wizard game!</p>

      <button class="play-btn" @click="startGame">
        PLAY
      </button>

      <p v-if="highScore > 0" class="high-score">
        High Score: {{ highScore.toLocaleString() }}
      </p>

      <div class="controls-hint">
        <p>Arrow Keys Up/Down or W/S to move</p>
        <p>Touch &amp; drag on mobile</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  background: radial-gradient(ellipse at center, rgba(26, 10, 46, 0.85) 0%, rgba(10, 5, 20, 0.95) 100%);
}

.menu-content {
  text-align: center;
  color: #fff;
  font-family: 'Segoe UI', Arial, sans-serif;
}

.title {
  font-size: 36px;
  color: #ffaa22;
  text-shadow: 0 0 20px rgba(255, 170, 34, 0.5), 2px 2px 4px rgba(0, 0, 0, 0.8);
  margin-bottom: 2px;
}

.subtitle {
  font-size: 20px;
  color: #ff6644;
  font-style: italic;
  margin-bottom: 16px;
}

.tagline {
  font-size: 13px;
  color: #aaaacc;
  margin-bottom: 20px;
}

.play-btn {
  display: inline-block;
  padding: 10px 40px;
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  background: linear-gradient(180deg, #ff6600, #cc3300);
  border: 2px solid #ff8833;
  border-radius: 8px;
  cursor: pointer;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  transition: transform 0.1s, box-shadow 0.1s;
  box-shadow: 0 4px 12px rgba(255, 100, 0, 0.4);
}

.play-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(255, 100, 0, 0.6);
}

.play-btn:active {
  transform: scale(0.98);
}

.high-score {
  margin-top: 12px;
  font-size: 14px;
  color: #ffdd44;
}

.controls-hint {
  margin-top: 16px;
  font-size: 11px;
  color: #666688;
  line-height: 1.6;
}
</style>
