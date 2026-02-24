import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { useGameStore } from '@/stores/gameStore'

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene')
  }

  create(): void {
    const store = useGameStore()
    store.setGameState('menu')
    store.loadHighScore()

    EventBus.emit('current-scene-ready', this)

    EventBus.once('start-game', () => {
      this.scene.start('GameScene')
    })
  }
}
