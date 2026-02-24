import Phaser from 'phaser'
import { StaffDefinition } from '../data/staffDefs'
import { PATH_RIGHT_X } from '../data/gameConstants'

export class Projectile extends Phaser.Physics.Arcade.Sprite {
  public damage: number = 10
  public isAoe: boolean = false
  public aoeRadius: number = 0
  public isChain: boolean = false
  public chainCount: number = 0

  constructor(scene: Phaser.Scene, x: number, y: number, texture: string = 'projectile-firebolt') {
    super(scene, x, y, texture)
  }

  fire(x: number, y: number, staffDef: StaffDefinition, damageMultiplier: number = 1): void {
    this.setPosition(x, y)
    this.setTexture(staffDef.projectileTexture)
    this.setActive(true)
    this.setVisible(true)
    this.body!.enable = true

    this.damage = Math.floor(staffDef.damage * damageMultiplier)
    this.isAoe = staffDef.aoe
    this.aoeRadius = staffDef.aoeRadius
    this.isChain = staffDef.chain
    this.chainCount = staffDef.chainCount

    // Fire straight to the right
    this.setVelocityX(staffDef.projectileSpeed)
    this.setDepth(Math.floor(this.y) - 1)
  }

  deactivate(): void {
    this.setActive(false)
    this.setVisible(false)
    this.body!.enable = false
    this.setVelocity(0, 0)
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta)
    if (!this.active) return

    if (this.x > PATH_RIGHT_X + 30) {
      this.deactivate()
    }
  }
}
