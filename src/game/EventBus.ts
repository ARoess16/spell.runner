import Phaser from 'phaser'

/**
 * Typed event map for the game.
 * Each key is an event name, and its value is the callback signature.
 */
export interface GameEventMap {
  'current-scene-ready': (scene: Phaser.Scene) => void
  'start-game': () => void
  'restart-game': () => void
  'quit-to-menu': () => void
  'pause-game': () => void
  'resume-game': () => void
  'level-up': (level: number) => void
  'staff-acquired': (staffKey: string) => void
}

type EventName = keyof GameEventMap

const emitter = new Phaser.Events.EventEmitter()

/**
 * Type-safe EventBus wrapper around Phaser's EventEmitter.
 */
export const EventBus = {
  emit<K extends EventName>(event: K, ...args: Parameters<GameEventMap[K]>): void {
    emitter.emit(event, ...args)
  },

  on<K extends EventName>(event: K, fn: GameEventMap[K], context?: unknown): void {
    emitter.on(event, fn as (...args: unknown[]) => void, context)
  },

  once<K extends EventName>(event: K, fn: GameEventMap[K], context?: unknown): void {
    emitter.once(event, fn as (...args: unknown[]) => void, context)
  },

  off<K extends EventName>(event: K, fn: GameEventMap[K], context?: unknown): void {
    emitter.off(event, fn as (...args: unknown[]) => void, context)
  },
}
