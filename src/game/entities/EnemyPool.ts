import Phaser from 'phaser'
import { Enemy } from './Enemy'
import { EnemyDefinition } from '../data/enemyDefs'

export class EnemyPool extends Phaser.Physics.Arcade.Group {
  constructor(scene: Phaser.Scene) {
    super(scene.physics.world, scene, {
      classType: Enemy,
      maxSize: 60,
      runChildUpdate: true,
      active: false,
      visible: false,
    })
  }

  spawn(x: number, y: number, def: EnemyDefinition, lane?: number): Enemy | null {
    // Use spritesheet key if available, otherwise use placeholder
    const textureKey = def.spriteKey ?? `enemy-${def.type}`
    const enemy = this.get(x, y, textureKey) as Enemy | null
    if (enemy) {
      enemy.spawn(x, y, def, lane)
    }
    return enemy
  }
}
