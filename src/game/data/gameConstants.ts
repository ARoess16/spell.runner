export const GAME_WIDTH = 854
export const GAME_HEIGHT = 480

export const LANE_COUNT = 5

// Flat lane layout: lanes are evenly distributed vertically with padding
export const PATH_PADDING_TOP = 50    // space above the top lane (HUD area)
export const PATH_PADDING_BOTTOM = 10 // space below the bottom lane
export const PATH_HEIGHT = GAME_HEIGHT - PATH_PADDING_TOP - PATH_PADDING_BOTTOM
export const LANE_HEIGHT = PATH_HEIGHT / LANE_COUNT

// Horizontal boundaries
export const PATH_LEFT_X = 80        // where wizard stands
export const PATH_RIGHT_X = GAME_WIDTH - 10  // where enemies spawn

export const WIZARD_MOVE_SPEED = 300
export const WIZARD_START_X = PATH_LEFT_X

export const BASE_FIRE_RATE = 500 // ms between shots
export const BASE_PROJECTILE_SPEED = 400

export const INITIAL_WAVE_INTERVAL = 3000 // ms between enemy waves
export const MIN_WAVE_INTERVAL = 1000
export const ICE_BLOCK_INTERVAL = 15000 // ms between ice block spawns
export const ICE_BLOCK_BASE_HP = 100
export const ICE_BLOCK_SPEED = 40

export const COMBO_TIMEOUT = 2000 // ms before combo resets
export const MAX_COMBO = 5

export const STARTING_HEALTH = 100
export const ENEMY_SPAWN_X = PATH_RIGHT_X

// Orb power-ups
export const ORB_SPAWN_INTERVAL = 12000  // ms between orb spawn attempts
export const ORB_SPEED = 60             // px/s leftward drift
export const DOUBLE_SHOT_DURATION = 30000 // 30 seconds for double-projectile buff
export const HEALTH_REGEN_PERCENT = 10   // 10% of max health restored
