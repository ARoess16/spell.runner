<script setup lang="ts">
import { EventBus } from '@/game/EventBus'

function resume() {
  EventBus.emit('resume-game')
}

function quit() {
  EventBus.emit('resume-game')
  EventBus.emit('quit-to-menu')
}
</script>

<template>
  <div class="pause-overlay">
    <div class="pause-content">
      <h2 class="pause-title">Paused</h2>
      <div class="pause-buttons">
        <button class="btn btn-primary" @click="resume">Resume</button>
        <button class="btn btn-secondary" @click="quit">Quit</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pause-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 25;
  background: rgba(0, 0, 0, 0.7);
}

.pause-content {
  text-align: center;
  color: #fff;
  font-family: 'Segoe UI', Arial, sans-serif;
}

.pause-title {
  font-size: 32px;
  margin-bottom: 24px;
  color: #aaddff;
}

.pause-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn {
  padding: 12px 36px;
  font-size: 16px;
  font-weight: bold;
  border: 2px solid;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.1s;
}

.btn:hover {
  transform: scale(1.03);
}

.btn-primary {
  color: #fff;
  background: linear-gradient(180deg, #4488ff, #2255cc);
  border-color: #6699ff;
}

.btn-secondary {
  color: #aaa;
  background: rgba(50, 50, 60, 0.8);
  border-color: #555;
}
</style>
