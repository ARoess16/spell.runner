import Phaser from 'phaser'
import {
  LANE_COUNT,
  PATH_PADDING_TOP,
  LANE_HEIGHT,
} from '../data/gameConstants'

/**
 * Convert a lane index (0..LANE_COUNT-1) to a Y position (center of that lane).
 * Flat layout — no perspective. Lane 0 is top, lane 4 is bottom.
 */
export function laneToY(lane: number): number {
  return PATH_PADDING_TOP + (lane + 0.5) * LANE_HEIGHT
}

/**
 * Pick `count` unique random lane indices.
 */
export function pickRandomLanes(count: number): number[] {
  const available = Array.from({ length: LANE_COUNT }, (_, i) => i)
  Phaser.Utils.Array.Shuffle(available)
  return available.slice(0, Math.min(count, LANE_COUNT))
}
