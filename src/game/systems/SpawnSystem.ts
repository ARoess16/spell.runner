import Phaser from 'phaser'
import { EnemyPool } from '../entities/EnemyPool'
import { IceBlockPool } from '../entities/IceBlockPool'
import { OrbPool } from '../entities/OrbPool'
import { OrbType } from '../entities/Orb'
import { EnemyDefinition, ENEMY_DEFS, ALL_ENEMY_TYPES } from '../data/enemyDefs'
import { STAFF_ORDER } from '../data/staffDefs'
import {
  INITIAL_WAVE_INTERVAL,
  MIN_WAVE_INTERVAL,
  ICE_BLOCK_INTERVAL,
  ICE_BLOCK_BASE_HP,
  ENEMY_SPAWN_X,
  LANE_COUNT,
  ORB_SPAWN_INTERVAL,
} from '../data/gameConstants'
import { laneToY, pickRandomLanes } from '../utils/MathHelpers'

const ORB_TYPES: OrbType[] = ['double-shot', 'heal']

export class SpawnSystem {
  private enemyPool: EnemyPool
  private iceBlockPool: IceBlockPool
  private orbPool: OrbPool
  private elapsedTime: number = 0
  private waveTimer: number = 0
  private waveInterval: number = INITIAL_WAVE_INTERVAL
  private iceBlockTimer: number = 0
  private orbTimer: number = 0
  private nextStaffIndex: number = 1

  constructor(enemyPool: EnemyPool, iceBlockPool: IceBlockPool, orbPool: OrbPool) {
    this.enemyPool = enemyPool
    this.iceBlockPool = iceBlockPool
    this.orbPool = orbPool
  }

  update(_time: number, delta: number): void {
    this.elapsedTime += delta
    this.waveTimer += delta
    this.iceBlockTimer += delta
    this.orbTimer += delta

    const difficulty = this.getDifficulty()

    if (this.waveTimer >= this.waveInterval) {
      this.waveTimer = 0
      this.spawnWave(difficulty)
      this.waveInterval = Math.max(
        MIN_WAVE_INTERVAL,
        INITIAL_WAVE_INTERVAL - this.elapsedTime * 0.02,
      )
    }

    if (this.iceBlockTimer >= ICE_BLOCK_INTERVAL) {
      this.iceBlockTimer = 0
      this.spawnIceBlock(difficulty)
    }

    if (this.orbTimer >= ORB_SPAWN_INTERVAL) {
      this.orbTimer = 0
      this.spawnOrb()
    }
  }

  private getDifficulty(): number {
    return 1 + (this.elapsedTime / 60000) * 0.5
  }

  private spawnWave(difficulty: number): void {
    const count = Phaser.Math.Between(2, Math.min(5, 2 + Math.floor(difficulty)))
    const lanes = pickRandomLanes(count)

    for (const lane of lanes) {
      const def = this.pickEnemyDef(difficulty)
      const y = laneToY(lane)
      this.enemyPool.spawn(ENEMY_SPAWN_X, y, def, lane)
    }
  }

  private pickEnemyDef(difficulty: number): EnemyDefinition {
    const available = ALL_ENEMY_TYPES.filter(
      (type) => ENEMY_DEFS[type].minDifficulty <= difficulty,
    )
    const type = Phaser.Utils.Array.GetRandom(available)
    return ENEMY_DEFS[type]
  }

  private spawnIceBlock(difficulty: number): void {
    const lane = Phaser.Math.Between(0, LANE_COUNT - 1)
    const y = laneToY(lane)
    const staffKey = this.getNextStaffKey()
    const hp = ICE_BLOCK_BASE_HP + Math.floor((difficulty - 1) * 50)
    this.iceBlockPool.spawn(ENEMY_SPAWN_X, y, hp, staffKey, lane)
  }

  private getNextStaffKey(): string {
    const key = STAFF_ORDER[this.nextStaffIndex % STAFF_ORDER.length]
    this.nextStaffIndex++
    return key
  }

  private spawnOrb(): void {
    const lane = Phaser.Math.Between(0, LANE_COUNT - 1)
    const type = Phaser.Utils.Array.GetRandom(ORB_TYPES) as OrbType
    this.orbPool.spawn(ENEMY_SPAWN_X, lane, type)
  }

  reset(): void {
    this.elapsedTime = 0
    this.waveTimer = 0
    this.waveInterval = INITIAL_WAVE_INTERVAL
    this.iceBlockTimer = 0
    this.orbTimer = 0
    this.nextStaffIndex = 1
  }
}
