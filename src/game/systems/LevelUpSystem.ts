import { Wizard } from '../entities/Wizard'
import { useGameStore } from '@/stores/gameStore'
import { EventBus } from '../EventBus'
import { LEVEL_THRESHOLDS, FIRE_RATE_MULTIPLIER, DAMAGE_BONUS_PER_LEVEL } from '../data/levelDefs'

export class LevelUpSystem {
  private wizard: Wizard
  private store: ReturnType<typeof useGameStore>
  private killsSinceLastLevel: number = 0
  private currentLevel: number = 1

  constructor(wizard: Wizard) {
    this.wizard = wizard
    this.store = useGameStore()
  }

  addKill(): void {
    this.killsSinceLastLevel++
    const threshold = this.getThreshold()
    this.store.setKillsToNextLevel(threshold - this.killsSinceLastLevel)

    if (this.killsSinceLastLevel >= threshold) {
      this.killsSinceLastLevel = 0
      this.levelUp()
    }
  }

  private getThreshold(): number {
    const idx = Math.min(this.currentLevel - 1, LEVEL_THRESHOLDS.length - 1)
    return LEVEL_THRESHOLDS[idx]
  }

  private levelUp(): void {
    this.currentLevel++
    this.store.setLevel(this.currentLevel)
    this.store.setKillsToNextLevel(this.getThreshold())

    // Attack speed: reduce fire interval
    const currentRate = this.wizard.getFireRate()
    this.wizard.setFireRate(currentRate * FIRE_RATE_MULTIPLIER)

    EventBus.emit('level-up', this.currentLevel)
  }

  getDamageMultiplier(): number {
    return 1 + (this.currentLevel - 1) * DAMAGE_BONUS_PER_LEVEL
  }

  reset(): void {
    this.killsSinceLastLevel = 0
    this.currentLevel = 1
  }
}
