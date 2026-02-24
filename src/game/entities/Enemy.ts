import Phaser from 'phaser'
import { EnemyType, EnemyDefinition } from '../data/enemyDefs'
import { PATH_LEFT_X } from '../data/gameConstants'
import { laneToY } from '../utils/MathHelpers'

/** Desired display size for enemies (in pixels) */
const ENEMY_DISPLAY_SIZE = 64

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  public hp: number = 1
  public maxHp: number = 1
  public speed: number = 100
  public pointValue: number = 10
  public damage: number = 10
  public enemyType: EnemyType = 'goblin'
  public lane: number = 0

  /** Whether this enemy uses a spritesheet animation */
  private hasSprite: boolean = false
  /** Base scale to shrink large sprite frames down to ENEMY_DISPLAY_SIZE */
  private baseDisplayScale: number = 1

  constructor(scene: Phaser.Scene, x: number, y: number, texture: string = 'enemy-goblin') {
    super(scene, x, y, texture)
  }

  spawn(x: number, y: number, def: EnemyDefinition, lane?: number): void {
    this.lane = lane ?? 0
    const laneY = laneToY(this.lane)
    this.setPosition(x, laneY)
    this.setActive(true)
    this.setVisible(true)
    this.body!.enable = true
    this.clearTint()

    this.hp = def.hp
    this.maxHp = def.hp
    this.speed = def.speed
    this.pointValue = def.points
    this.damage = def.damage
    this.enemyType = def.type
    this.hasSprite = def.spriteKey !== null

    if (this.hasSprite && def.spriteKey && def.walkAnim) {
      // Use spritesheet
      this.setTexture(def.spriteKey, 0)
      this.baseDisplayScale = ENEMY_DISPLAY_SIZE / def.spriteFrameSize

      // Flip horizontally so enemy faces left (toward the wizard)
      this.setFlipX(true)
      this.play(def.walkAnim)

      // Set physics body to match display size
      const body = this.body as Phaser.Physics.Arcade.Body
      const bSize = ENEMY_DISPLAY_SIZE * 0.7
      const bodyInFrame = bSize / this.baseDisplayScale
      const offset = (def.spriteFrameSize - bodyInFrame) / 2
      body.setSize(bodyInFrame, bodyInFrame)
      body.setOffset(offset, offset)
    } else {
      // Use placeholder texture
      this.setTexture(`enemy-${def.type}`)
      this.baseDisplayScale = 1
      this.setFlipX(false)
      if (this.anims.isPlaying) {
        this.anims.stop()
      }
    }

    this.setScale(this.baseDisplayScale)
    this.setDepth(Math.floor(laneY))

    // Move leftward
    this.setVelocityX(-this.speed)
  }

  takeDamage(amount: number): boolean {
    this.hp -= amount
    this.setTintFill(0xffffff)
    this.scene.time.delayedCall(60, () => {
      if (this.active) this.clearTint()
    })
    if (this.hp <= 0) {
      this.die()
      return true
    }
    return false
  }

  die(): void {
    this.setActive(false)
    this.setVisible(false)
    this.body!.enable = false
    this.setVelocity(0, 0)
    if (this.anims.isPlaying) {
      this.anims.stop()
    }
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta)
    if (!this.active) return

    // Off screen to the left = gone
    if (this.x < PATH_LEFT_X - 60) {
      this.die()
    }
  }
}
