import Phaser from 'phaser'
import { ICE_BLOCK_SPEED, PATH_LEFT_X } from '../data/gameConstants'
import { laneToY } from '../utils/MathHelpers'

/** Desired display size for the ice block (pixels) */
const ICE_BLOCK_DISPLAY_SIZE = 64
/** Ice block sprite frame size */
const ICE_BLOCK_FRAME_SIZE = 256

export class IceBlock extends Phaser.Physics.Arcade.Sprite {
  public hp: number = 100
  public maxHp: number = 100
  public staffReward: string = 'flame-staff'
  public lane: number = 0
  private hpText: Phaser.GameObjects.Text | null = null
  private baseDisplayScale: number = ICE_BLOCK_DISPLAY_SIZE / ICE_BLOCK_FRAME_SIZE

  constructor(scene: Phaser.Scene, x: number, y: number, texture: string = 'ice-block-sprite') {
    super(scene, x, y, texture, 0)
  }

  spawn(x: number, y: number, hp: number, staffKey: string, lane?: number): void {
    this.lane = lane ?? 0
    const laneY = laneToY(this.lane)
    this.setPosition(x, laneY)
    this.setActive(true)
    this.setVisible(true)
    this.body!.enable = true
    this.clearTint()
    this.hp = hp
    this.maxHp = hp
    this.staffReward = staffKey
    this.setVelocityX(-ICE_BLOCK_SPEED)
    this.setDepth(Math.floor(laneY))

    // Use the animated sprite
    this.setTexture('ice-block-sprite', 0)
    this.setScale(this.baseDisplayScale)
    this.play('ice-block-anim')

    // Physics body sized to display area
    const body = this.body as Phaser.Physics.Arcade.Body
    const bSize = ICE_BLOCK_DISPLAY_SIZE * 0.7
    const bodyInFrame = bSize / this.baseDisplayScale
    const offset = (ICE_BLOCK_FRAME_SIZE - bodyInFrame) / 2
    body.setSize(bodyInFrame, bodyInFrame)
    body.setOffset(offset, offset)

    this.hpText = this.scene.add.text(x, laneY - 40, String(this.hp), {
      fontSize: '16px',
      color: '#00ffff',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(10)
  }

  takeDamage(amount: number): boolean {
    this.hp -= amount
    if (this.hpText) {
      this.hpText.setText(String(Math.max(0, this.hp)))
    }
    this.setTintFill(0xffffff)
    this.scene.time.delayedCall(60, () => {
      if (this.active) this.clearTint()
    })
    if (this.hp <= 0) {
      this.shatter()
      return true
    }
    return false
  }

  shatter(): void {
    if (this.hpText) {
      this.hpText.destroy()
      this.hpText = null
    }
    if (this.anims.isPlaying) {
      this.anims.stop()
    }
    this.setActive(false)
    this.setVisible(false)
    this.body!.enable = false
    this.setVelocity(0, 0)
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta)
    if (!this.active) return

    // Update HP text position to follow the block
    if (this.hpText && this.active) {
      this.hpText.setPosition(this.x, this.y - 35)
    }

    if (this.x < PATH_LEFT_X - 60) {
      this.shatter()
    }
  }
}
