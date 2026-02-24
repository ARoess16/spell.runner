export type EnemyType = 'goblin' | 'orc' | 'troll' | 'werewolf' | 'skeleton'

export interface EnemyDefinition {
  type: EnemyType
  hp: number
  speed: number
  damage: number
  points: number
  color: number
  width: number
  height: number
  minDifficulty: number // difficulty scale threshold to start spawning
  spriteKey: string | null // spritesheet key for walk animation (null = use placeholder)
  walkAnim: string | null // animation key to play while walking
  idleAnim: string | null // animation key for idle state
  /** Base frame size of the spritesheet (used to calculate display scale) */
  spriteFrameSize: number
}

export const ENEMY_DEFS: Record<EnemyType, EnemyDefinition> = {
  goblin: {
    type: 'goblin',
    hp: 15,
    speed: 120,
    damage: 8,
    points: 10,
    color: 0x33cc33,
    width: 24,
    height: 24,
    minDifficulty: 0,
    spriteKey: 'goblin-walk',
    walkAnim: 'goblin-walk-anim',
    idleAnim: 'goblin-idle-anim',
    spriteFrameSize: 512,
  },
  orc: {
    type: 'orc',
    hp: 30,
    speed: 80,
    damage: 15,
    points: 20,
    color: 0x228822,
    width: 32,
    height: 32,
    minDifficulty: 0,
    spriteKey: 'orc-walk',
    walkAnim: 'orc-walk-anim',
    idleAnim: 'orc-idle-anim',
    spriteFrameSize: 512,
  },
  troll: {
    type: 'troll',
    hp: 80,
    speed: 50,
    damage: 25,
    points: 40,
    color: 0x885522,
    width: 40,
    height: 40,
    minDifficulty: 1.5,
    spriteKey: 'troll-walk',
    walkAnim: 'troll-walk-anim',
    idleAnim: 'troll-idle-anim',
    spriteFrameSize: 512,
  },
  werewolf: {
    type: 'werewolf',
    hp: 25,
    speed: 160,
    damage: 20,
    points: 30,
    color: 0x888888,
    width: 30,
    height: 30,
    minDifficulty: 2.0,
    spriteKey: 'werewolf-walk',
    walkAnim: 'werewolf-walk-anim',
    idleAnim: 'werewolf-idle-anim',
    spriteFrameSize: 512,
  },
  skeleton: {
    type: 'skeleton',
    hp: 20,
    speed: 90,
    damage: 12,
    points: 25,
    color: 0xdddddd,
    width: 28,
    height: 28,
    minDifficulty: 2.5,
    spriteKey: 'skeleton-walk',
    walkAnim: 'skeleton-walk-anim',
    idleAnim: 'skeleton-idle-anim',
    spriteFrameSize: 512,
  },
}

export const ALL_ENEMY_TYPES: EnemyType[] = ['goblin', 'orc', 'troll', 'werewolf', 'skeleton']
