<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores/gameStore'
import { EventBus } from '@/game/EventBus'

const store = useGameStore()
const { score, killCount, level, currentStaff, highScore } = storeToRefs(store)

const isNewHighScore = computed(() => score.value >= highScore.value && score.value > 0)

function restart() {
  EventBus.emit('restart-game')
}

function mainMenu() {
  EventBus.emit('quit-to-menu')
}
</script>

<template>
  <div class="gameover-overlay">
    <div class="gameover-content">
      <h1 class="gameover-title">Game Over</h1>

      <p v-if="isNewHighScore" class="new-highscore">New High Score!</p>

      <div class="stats">
        <div class="stat-row">
          <span class="stat-label">Score</span>
          <span class="stat-value score-value">{{ score.toLocaleString() }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">Mobs Destroyed</span>
          <span class="stat-value">{{ killCount.toLocaleString() }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">Level Reached</span>
          <span class="stat-value">{{ level }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">Best Staff</span>
          <span class="stat-value">{{ currentStaff.name }}</span>
        </div>
      </div>

      <div class="buttons">
        <button class="btn btn-primary" @click="restart">Try Again</button>
        <button class="btn btn-secondary" @click="mainMenu">Main Menu</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gameover-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  background: radial-gradient(ellipse at center, rgba(40, 10, 10, 0.9) 0%, rgba(10, 5, 10, 0.95) 100%);
}

.gameover-content {
  text-align: center;
  color: #fff;
  font-family: 'Segoe UI', Arial, sans-serif;
  padding: 16px 24px;
}

.gameover-title {
  font-size: 36px;
  color: #ff4444;
  text-shadow: 0 0 20px rgba(255, 50, 50, 0.5), 2px 2px 4px rgba(0, 0, 0, 0.8);
  margin-bottom: 4px;
}

.new-highscore {
  font-size: 18px;
  color: #ffdd44;
  animation: hs-glow 0.6s ease-in-out infinite alternate;
  margin-bottom: 8px;
}

@keyframes hs-glow {
  from { text-shadow: 0 0 8px rgba(255, 220, 68, 0.5); }
  to { text-shadow: 0 0 16px rgba(255, 220, 68, 0.9); }
}

.stats {
  margin: 10px 0;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  min-width: 240px;
}

.stat-label {
  color: #999;
  font-size: 14px;
}

.stat-value {
  font-weight: bold;
  font-size: 14px;
}

.score-value {
  color: #ffdd44;
  font-size: 18px;
}

.buttons {
  margin-top: 14px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 12px;
}

.btn {
  padding: 10px 28px;
  font-size: 15px;
  font-weight: bold;
  border: 2px solid;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.1s;
}

.btn:hover {
  transform: scale(1.03);
}

.btn:active {
  transform: scale(0.98);
}

.btn-primary {
  color: #fff;
  background: linear-gradient(180deg, #ff6600, #cc3300);
  border-color: #ff8833;
}

.btn-secondary {
  color: #aaa;
  background: rgba(50, 50, 60, 0.8);
  border-color: #555;
}
</style>
