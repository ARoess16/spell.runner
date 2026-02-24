import Phaser from 'phaser'
import { Orb, OrbType } from './Orb'

export class OrbPool extends Phaser.Physics.Arcade.Group {
  constructor(scene: Phaser.Scene) {
    super(scene.physics.world, scene, {
      classType: Orb,
      maxSize: 5,
      runChildUpdate: true,
      active: false,
      visible: false,
    })
  }

  spawn(x: number, lane: number, type: OrbType): Orb | null {
    const orb = this.get(x, 0, 'orb-double-shot') as Orb | null
    if (orb) {
      orb.spawn(x, lane, type)
    }
    return orb
  }
}
