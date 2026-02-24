import Phaser from 'phaser'
import { gameConfig } from './config'

export function StartGame(parent: string): Phaser.Game {
  return new Phaser.Game({ ...gameConfig, parent })
}
