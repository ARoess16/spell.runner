import Phaser from 'phaser'
import { ORB_SPEED, PATH_LEFT_X } from '../data/gameConstants'
import { laneToY } from '../utils/MathHelpers'

export type OrbType = 'double-shot' | 'heal'

export class Orb extends Phaser.Physics.Arcade.Sprite {
  public orbType: OrbType = 'double-shot'
  public lane: number = 0

  constructor(scene: Phaser.Scene, x: number, y: number, texture: string = 'orb-double-shot') {
    super(scene, x, y, texture)
  }

  spawn(x: number, lane: number, type: OrbType): void {
    this.orbType = type
    this.lane = lane
    const laneY = laneToY(lane)

    const texKey = type === 'double-shot' ? 'orb-double-shot' : 'orb-heal'
    this.setTexture(texKey)

    this.setPosition(x, laneY)
    this.setActive(true)
    this.setVisible(true)
    this.body!.enable = true
    this.setVelocityX(-ORB_SPEED)
    this.setDepth(Math.floor(laneY) + 1)
  }

  collect(): void {
    this.setActive(false)
    this.setVisible(false)
    this.body!.enable = false
    this.setVelocity(0, 0)
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta)
    if (!this.active) return

    // Despawn if it drifts past the left edge
    if (this.x < PATH_LEFT_X - 60) {
      this.collect()
    }
  }
}
