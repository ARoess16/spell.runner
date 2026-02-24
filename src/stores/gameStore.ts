import { defineStore } from 'pinia'
import { STARTING_HEALTH } from '@/game/data/gameConstants'

export type GameState = 'menu' | 'playing' | 'paused' | 'gameover'

export interface StaffInfo {
  name: string
  color: number
  damage: number
}

export const useGameStore = defineStore('game', {
  state: () => ({
    gameState: 'menu' as GameState,
    score: 0,
    health: STARTING_HEALTH,
    maxHealth: STARTING_HEALTH,
    level: 1,
    killCount: 0,
    killsToNextLevel: 50,
    comboMultiplier: 1,
    currentStaff: { name: 'Firebolt', color: 0xff4400, damage: 10 } as StaffInfo,
    highScore: 0,
    // Buff state
    doubleShotActive: false,
    doubleShotTimeLeft: 0, // ms remaining
  }),
  actions: {
    reset() {
      this.score = 0
      this.health = STARTING_HEALTH
      this.maxHealth = STARTING_HEALTH
      this.level = 1
      this.killCount = 0
      this.killsToNextLevel = 50
      this.comboMultiplier = 1
      this.currentStaff = { name: 'Firebolt', color: 0xff4400, damage: 10 }
      this.doubleShotActive = false
      this.doubleShotTimeLeft = 0
    },
    setGameState(state: GameState) {
      this.gameState = state
    },
    addScore(points: number) {
      this.score += Math.floor(points * this.comboMultiplier)
    },
    takeDamage(amount: number) {
      this.health = Math.max(0, this.health - amount)
    },
    addKill() {
      this.killCount++
    },
    setLevel(level: number) {
      this.level = level
    },
    setKillsToNextLevel(kills: number) {
      this.killsToNextLevel = kills
    },
    setStaff(staff: StaffInfo) {
      this.currentStaff = staff
    },
    setCombo(mult: number) {
      this.comboMultiplier = mult
    },
    saveHighScore() {
      if (this.score > this.highScore) {
        this.highScore = this.score
        localStorage.setItem('spellrunner_highscore', String(this.score))
      }
    },
    loadHighScore() {
      this.highScore = Number(localStorage.getItem('spellrunner_highscore') || 0)
    },
    activateDoubleShot(duration: number) {
      this.doubleShotActive = true
      this.doubleShotTimeLeft = duration
    },
    updateDoubleShotTimer(delta: number) {
      if (!this.doubleShotActive) return
      this.doubleShotTimeLeft -= delta
      if (this.doubleShotTimeLeft <= 0) {
        this.doubleShotActive = false
        this.doubleShotTimeLeft = 0
      }
    },
    healPercent(percent: number) {
      const amount = Math.floor(this.maxHealth * (percent / 100))
      this.health = Math.min(this.maxHealth, this.health + amount)
    },
  },
})
