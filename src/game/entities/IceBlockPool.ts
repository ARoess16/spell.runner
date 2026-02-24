import Phaser from 'phaser'
import { IceBlock } from './IceBlock'

export class IceBlockPool extends Phaser.Physics.Arcade.Group {
  constructor(scene: Phaser.Scene) {
    super(scene.physics.world, scene, {
      classType: IceBlock,
      maxSize: 5,
      runChildUpdate: true,
      active: false,
      visible: false,
    })
  }

  spawn(x: number, y: number, hp: number, staffKey: string, lane?: number): IceBlock | null {
    const block = this.get(x, y, 'ice-block-sprite') as IceBlock | null
    if (block) {
      block.spawn(x, y, hp, staffKey, lane)
    }
    return block
  }
}
