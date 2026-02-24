<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores/gameStore'

const store = useGameStore()
const {
  health,
  maxHealth,
  score,
  level,
  killCount,
  comboMultiplier,
  currentStaff,
  doubleShotActive,
  doubleShotTimeLeft,
} = storeToRefs(store)

const doubleShotSeconds = computed(() =>
  Math.ceil(doubleShotTimeLeft.value / 1000)
)

</script>

<template>
  <div class="hud-overlay">
    <div class="hud-top">
      <div class="hud-row">
        <div class="health-section">
          <span class="health-label">HP</span>
          <div class="health-bar">
            <div
              class="health-fill"
              :style="{ width: (health / maxHealth * 100) + '%' }"
            />
          </div>
        </div>
        <div class="score-section">
          {{ score.toLocaleString() }}
        </div>
      </div>
      <div class="hud-row secondary">
        <div class="level-info">
          Lv.{{ level }}
        </div>
        <div class="staff-info">
          {{ currentStaff.name }}
        </div>
        <div class="kills-info">
          {{ killCount }} kills
        </div>
        <div v-if="comboMultiplier > 1" class="combo-badge">
          x{{ comboMultiplier }}
        </div>
        <div v-if="doubleShotActive" class="buff-badge double-shot">
          2x Shot {{ doubleShotSeconds }}s
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hud-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  pointer-events: none;
  z-index: 10;
  padding: 8px 12px;
  font-family: 'Segoe UI', Arial, sans-serif;
  color: #fff;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.hud-top {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hud-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hud-row.secondary {
  font-size: 12px;
  opacity: 0.9;
  gap: 16px;
}

.health-section {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
}

.health-label {
  font-size: 11px;
  font-weight: bold;
  color: #ff6666;
}

.health-bar {
  flex: 1;
  height: 10px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.health-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff3333, #33ff33);
  transition: width 0.2s ease;
  border-radius: 5px;
}

.score-section {
  font-size: 18px;
  font-weight: bold;
  color: #ffdd44;
  min-width: 80px;
  text-align: right;
}

.level-info {
  font-weight: bold;
  color: #aaddff;
}

.staff-info {
  color: #ffaa44;
}

.kills-info {
  color: #aaaaaa;
}

.combo-badge {
  background: rgba(255, 100, 0, 0.8);
  padding: 1px 8px;
  border-radius: 8px;
  font-weight: bold;
  font-size: 13px;
  animation: combo-pulse 0.5s ease-in-out infinite alternate;
}

@keyframes combo-pulse {
  from { transform: scale(1); }
  to { transform: scale(1.1); }
}

.buff-badge {
  padding: 1px 8px;
  border-radius: 8px;
  font-weight: bold;
  font-size: 11px;
  animation: combo-pulse 0.5s ease-in-out infinite alternate;
}

.buff-badge.double-shot {
  background: rgba(255, 170, 0, 0.8);
  color: #fff;
}
</style>
