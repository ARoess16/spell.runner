import { useGameStore } from '@/stores/gameStore'
import { COMBO_TIMEOUT, MAX_COMBO } from '../data/gameConstants'

export class ScoreSystem {
  private store: ReturnType<typeof useGameStore>
  private comboTimer: number = 0
  private currentCombo: number = 1

  constructor() {
    this.store = useGameStore()
  }

  addKill(pointValue: number): void {
    this.currentCombo = Math.min(this.currentCombo + 1, MAX_COMBO)
    this.comboTimer = COMBO_TIMEOUT
    this.store.setCombo(this.currentCombo)
    this.store.addScore(pointValue)
    this.store.addKill()
  }

  update(delta: number): void {
    if (this.currentCombo > 1) {
      this.comboTimer -= delta
      if (this.comboTimer <= 0) {
        this.currentCombo = 1
        this.store.setCombo(1)
      }
    }
  }

  reset(): void {
    this.currentCombo = 1
    this.comboTimer = 0
  }
}
