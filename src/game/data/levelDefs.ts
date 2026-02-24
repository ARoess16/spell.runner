// Kills needed to reach the next level (index = current level - 1)
export const LEVEL_THRESHOLDS: number[] = [
  50,   // Level 1 -> 2
  75,   // Level 2 -> 3
  100,  // Level 3 -> 4
  125,  // Level 4 -> 5
  150,  // Level 5 -> 6
  175,  // Level 6 -> 7
  200,  // Level 7 -> 8
  225,  // Level 8 -> 9
  250,  // Level 9 -> 10
  300,  // Level 10+
]

export const FIRE_RATE_MULTIPLIER = 0.92  // multiply fire rate interval by this each level
export const DAMAGE_BONUS_PER_LEVEL = 0.10 // +10% per level
