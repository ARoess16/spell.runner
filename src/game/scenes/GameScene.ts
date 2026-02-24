import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { useGameStore } from '@/stores/gameStore'
import { Wizard } from '../entities/Wizard'
import { ProjectilePool } from '../entities/ProjectilePool'
import { EnemyPool } from '../entities/EnemyPool'
import { IceBlockPool } from '../entities/IceBlockPool'
import { OrbPool } from '../entities/OrbPool'
import { InputSystem } from '../systems/InputSystem'
import { SpawnSystem } from '../systems/SpawnSystem'
import { CollisionSystem } from '../systems/CollisionSystem'
import { ScoreSystem } from '../systems/ScoreSystem'
import { LevelUpSystem } from '../systems/LevelUpSystem'
import { StaffSystem } from '../systems/StaffSystem'
import { EffectsSystem } from '../systems/EffectsSystem'
import { GAME_WIDTH, GAME_HEIGHT, WIZARD_START_X, PATH_PADDING_TOP, PATH_HEIGHT } from '../data/gameConstants'
import { StaffDefinition } from '../data/staffDefs'

export class GameScene extends Phaser.Scene {
  private wizard!: Wizard
  private projectilePool!: ProjectilePool
  private enemyPool!: EnemyPool
  private iceBlockPool!: IceBlockPool
  private orbPool!: OrbPool

  private inputSystem!: InputSystem
  private spawnSystem!: SpawnSystem
  private collisionSystem!: CollisionSystem
  private scoreSystem!: ScoreSystem
  private levelUpSystem!: LevelUpSystem
  private staffSystem!: StaffSystem
  private effectsSystem!: EffectsSystem

  private store!: ReturnType<typeof useGameStore>
  private gameOver: boolean = false

  constructor() {
    super('GameScene')
  }

  create(): void {
    this.store = useGameStore()
    this.store.reset()
    this.store.setGameState('playing')
    this.gameOver = false

    // Dark base behind everything
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x0a0520).setDepth(-2)

    // Forest background — anchored from the bottom so the grassy area
    // fills the lanes and the tree line sits at the top edge or above
    const bg = this.add.image(GAME_WIDTH / 2, PATH_PADDING_TOP + PATH_HEIGHT, 'forest-bg')
    bg.setOrigin(0.5, 1) // anchor bottom-center
    bg.setDisplaySize(GAME_WIDTH, PATH_HEIGHT)
    bg.setDepth(-1)

    // Create wizard
    this.wizard = new Wizard(this, WIZARD_START_X, GAME_HEIGHT / 2)
    this.wizard.setDepth(5)

    // Create pools
    this.projectilePool = new ProjectilePool(this)
    this.enemyPool = new EnemyPool(this)
    this.iceBlockPool = new IceBlockPool(this)
    this.orbPool = new OrbPool(this)

    // Create systems
    this.scoreSystem = new ScoreSystem()
    this.levelUpSystem = new LevelUpSystem(this.wizard)
    this.staffSystem = new StaffSystem(this.wizard)
    this.effectsSystem = new EffectsSystem(this)
    this.inputSystem = new InputSystem(this, this.wizard)
    this.spawnSystem = new SpawnSystem(this.enemyPool, this.iceBlockPool, this.orbPool)
    this.collisionSystem = new CollisionSystem(
      this,
      this.wizard,
      this.projectilePool,
      this.enemyPool,
      this.iceBlockPool,
      this.orbPool,
      this.scoreSystem,
      this.levelUpSystem,
      this.staffSystem,
      this.effectsSystem,
    )

    // Register collisions
    this.collisionSystem.register()

    // Set wizard fire callback
    this.wizard.setFireCallback((x: number, y: number, staff: StaffDefinition) => {
      const mult = this.levelUpSystem.getDamageMultiplier()
      this.projectilePool.fire(x, y, staff, mult)
      // Double-shot buff: fire a second projectile with slight Y offset
      if (this.store.doubleShotActive) {
        this.projectilePool.fire(x, y - 16, staff, mult)
      }
    })

    // Listen for pause/resume
    EventBus.on('pause-game', this.pauseGame, this)
    EventBus.on('resume-game', this.resumeGame, this)

    EventBus.emit('current-scene-ready', this)
  }

  update(time: number, delta: number): void {
    if (this.gameOver) return

    // Input
    this.inputSystem.update()

    // Wizard auto-fire
    this.wizard.update(time, delta)

    // Spawn enemies and ice blocks
    this.spawnSystem.update(time, delta)

    // Score combo decay
    this.scoreSystem.update(delta)

    // Tick buff timers
    this.store.updateDoubleShotTimer(delta)

    // Check death
    if (this.store.health <= 0) {
      this.handleGameOver()
    }
  }

  private handleGameOver(): void {
    this.gameOver = true
    this.store.saveHighScore()

    // Freeze all movement
    this.physics.pause()

    // Brief delay then transition
    this.time.delayedCall(800, () => {
      this.cleanup()
      this.scene.start('GameOverScene')
    })
  }

  private pauseGame(): void {
    this.scene.pause()
    this.store.setGameState('paused')
  }

  private resumeGame(): void {
    this.scene.resume()
    this.store.setGameState('playing')
  }

  private cleanup(): void {
    EventBus.off('pause-game', this.pauseGame, this)
    EventBus.off('resume-game', this.resumeGame, this)
  }
}
