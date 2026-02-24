import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { useGameStore } from '@/stores/gameStore'

export class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOverScene')
  }

  create(): void {
    const store = useGameStore()
    store.saveHighScore()
    store.setGameState('gameover')

    EventBus.emit('current-scene-ready', this)

    EventBus.once('restart-game', () => {
      store.reset()
      this.scene.start('GameScene')
    })

    EventBus.once('quit-to-menu', () => {
      store.reset()
      this.scene.start('MainMenuScene')
    })
  }
}
