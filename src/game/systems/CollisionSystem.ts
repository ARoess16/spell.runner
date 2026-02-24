import Phaser from 'phaser'
import { Wizard } from '../entities/Wizard'
import { Projectile } from '../entities/Projectile'
import { ProjectilePool } from '../entities/ProjectilePool'
import { Enemy } from '../entities/Enemy'
import { EnemyPool } from '../entities/EnemyPool'
import { IceBlock } from '../entities/IceBlock'
import { IceBlockPool } from '../entities/IceBlockPool'
import { Orb } from '../entities/Orb'
import { OrbPool } from '../entities/OrbPool'
import { ScoreSystem } from './ScoreSystem'
import { LevelUpSystem } from './LevelUpSystem'
import { StaffSystem } from './StaffSystem'
import { EffectsSystem } from './EffectsSystem'
import { useGameStore } from '@/stores/gameStore'
import { EventBus } from '../EventBus'
import { DOUBLE_SHOT_DURATION, HEALTH_REGEN_PERCENT } from '../data/gameConstants'

export class CollisionSystem {
  private scene: Phaser.Scene
  private wizard: Wizard
  private projectilePool: ProjectilePool
  private enemyPool: EnemyPool
  private iceBlockPool: IceBlockPool
  private orbPool: OrbPool
  private scoreSystem: ScoreSystem
  private levelUpSystem: LevelUpSystem
  private staffSystem: StaffSystem
  private effectsSystem: EffectsSystem
  private store: ReturnType<typeof useGameStore>

  constructor(
    scene: Phaser.Scene,
    wizard: Wizard,
    projectilePool: ProjectilePool,
    enemyPool: EnemyPool,
    iceBlockPool: IceBlockPool,
    orbPool: OrbPool,
    scoreSystem: ScoreSystem,
    levelUpSystem: LevelUpSystem,
    staffSystem: StaffSystem,
    effectsSystem: EffectsSystem,
  ) {
    this.scene = scene
    this.wizard = wizard
    this.projectilePool = projectilePool
    this.enemyPool = enemyPool
    this.iceBlockPool = iceBlockPool
    this.orbPool = orbPool
    this.scoreSystem = scoreSystem
    this.levelUpSystem = levelUpSystem
    this.staffSystem = staffSystem
    this.effectsSystem = effectsSystem
    this.store = useGameStore()
  }

  register(): void {
    // Projectile hits Enemy
    this.scene.physics.add.overlap(
      this.projectilePool,
      this.enemyPool,
      this.onProjectileHitEnemy as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    )

    // Projectile hits IceBlock
    this.scene.physics.add.overlap(
      this.projectilePool,
      this.iceBlockPool,
      this.onProjectileHitIceBlock as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    )

    // Enemy reaches Wizard
    this.scene.physics.add.overlap(
      this.wizard,
      this.enemyPool,
      this.onEnemyHitWizard as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    )

    // Wizard touches Orb
    this.scene.physics.add.overlap(
      this.wizard,
      this.orbPool,
      this.onWizardTouchOrb as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    )
  }

  private onProjectileHitEnemy(
    projGO: Phaser.GameObjects.GameObject,
    enemyGO: Phaser.GameObjects.GameObject,
  ): void {
    const projectile = projGO as Projectile
    const enemy = enemyGO as Enemy
    if (!projectile.active || !enemy.active) return

    // AoE splash damage
    if (projectile.isAoe) {
      this.handleAoeDamage(projectile)
    }

    const killed = enemy.takeDamage(projectile.damage)
    projectile.deactivate()

    if (killed) {
      this.scoreSystem.addKill(enemy.pointValue)
      this.levelUpSystem.addKill()
      this.effectsSystem.spawnDeathEffect(enemy.x, enemy.y)
    }

    this.effectsSystem.spawnDamageNumber(enemy.x, enemy.y, projectile.damage)
  }

  private onProjectileHitIceBlock(
    projGO: Phaser.GameObjects.GameObject,
    blockGO: Phaser.GameObjects.GameObject,
  ): void {
    const projectile = projGO as Projectile
    const iceBlock = blockGO as IceBlock
    if (!projectile.active || !iceBlock.active) return

    const shattered = iceBlock.takeDamage(projectile.damage)
    projectile.deactivate()

    if (shattered) {
      this.staffSystem.acquireStaff(iceBlock.staffReward)
      this.effectsSystem.spawnShatterEffect(iceBlock.x, iceBlock.y)
      EventBus.emit('staff-acquired', iceBlock.staffReward)
    }
  }

  private onEnemyHitWizard(
    _wizardGO: Phaser.GameObjects.GameObject,
    enemyGO: Phaser.GameObjects.GameObject,
  ): void {
    const enemy = enemyGO as Enemy
    if (!enemy.active) return

    this.store.takeDamage(enemy.damage)
    enemy.die()

    // Screen shake
    this.scene.cameras.main.shake(100, 0.01)
    // Flash wizard red
    this.wizard.setTintFill(0xff0000)
    this.scene.time.delayedCall(100, () => {
      this.wizard.clearTint()
    })
  }

  private onWizardTouchOrb(
    _wizardGO: Phaser.GameObjects.GameObject,
    orbGO: Phaser.GameObjects.GameObject,
  ): void {
    const orb = orbGO as Orb
    if (!orb.active) return

    orb.collect()

    if (orb.orbType === 'double-shot') {
      this.store.activateDoubleShot(DOUBLE_SHOT_DURATION)
      this.effectsSystem.spawnBuffText(orb.x, orb.y, 'DOUBLE SHOT!', '#ffaa00')
    } else if (orb.orbType === 'heal') {
      this.store.healPercent(HEALTH_REGEN_PERCENT)
      this.effectsSystem.spawnBuffText(orb.x, orb.y, '+HEAL', '#66ff88')
    }
  }

  private handleAoeDamage(projectile: Projectile): void {
    const enemies = this.enemyPool.getChildren() as Enemy[]
    for (const e of enemies) {
      if (!e.active) continue
      const dist = Phaser.Math.Distance.Between(projectile.x, projectile.y, e.x, e.y)
      if (dist <= projectile.aoeRadius && dist > 0) {
        const killed = e.takeDamage(Math.floor(projectile.damage * 0.5))
        if (killed) {
          this.scoreSystem.addKill(e.pointValue)
          this.levelUpSystem.addKill()
          this.effectsSystem.spawnDeathEffect(e.x, e.y)
        }
      }
    }
  }
}
