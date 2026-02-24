import Phaser from 'phaser'
import { Projectile } from './Projectile'
import { StaffDefinition } from '../data/staffDefs'

export class ProjectilePool extends Phaser.Physics.Arcade.Group {
  constructor(scene: Phaser.Scene) {
    super(scene.physics.world, scene, {
      classType: Projectile,
      maxSize: 30,
      runChildUpdate: true,
      active: false,
      visible: false,
    })
  }

  fire(x: number, y: number, staffDef: StaffDefinition, damageMultiplier: number = 1): Projectile | null {
    const projectile = this.get(x, y, staffDef.projectileTexture) as Projectile | null
    if (projectile) {
      projectile.fire(x, y, staffDef, damageMultiplier)
    }
    return projectile
  }
}
