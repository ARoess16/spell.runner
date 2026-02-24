import {
  GAME_WIDTH,
  GAME_HEIGHT,
  LANE_COUNT,
  PATH_PADDING_TOP,
  PATH_HEIGHT,
  LANE_HEIGHT,
  PATH_LEFT_X,
  PATH_RIGHT_X,
} from '../data/gameConstants'

export class TextureGenerator {
  static generateAll(scene: Phaser.Scene): void {
    const gfx = scene.add.graphics()
    gfx.setVisible(false)

    // Wizard placeholder (blue triangle pointing right, 48x56)
    gfx.clear()
    gfx.fillStyle(0x3366ff)
    gfx.fillTriangle(48, 28, 0, 0, 0, 56)
    gfx.fillStyle(0x6699ff)
    gfx.fillCircle(16, 28, 8)
    gfx.generateTexture('wizard', 48, 56)

    // Projectiles
    gfx.clear()
    gfx.fillStyle(0xff4400)
    gfx.fillCircle(4, 4, 4)
    gfx.generateTexture('projectile-firebolt', 8, 8)

    gfx.clear()
    gfx.fillStyle(0xff6600)
    gfx.fillCircle(6, 6, 6)
    gfx.generateTexture('projectile-flame', 12, 12)

    gfx.clear()
    gfx.fillStyle(0x00ccff)
    gfx.fillCircle(5, 5, 5)
    gfx.generateTexture('projectile-frost', 10, 10)

    gfx.clear()
    gfx.fillStyle(0xffff00)
    gfx.fillRect(0, 1, 14, 4)
    gfx.generateTexture('projectile-lightning', 14, 6)

    gfx.clear()
    gfx.fillStyle(0xff2200)
    gfx.fillCircle(7, 7, 7)
    gfx.generateTexture('projectile-meteor', 14, 14)

    // Enemies (placeholders for those without sprites)
    gfx.clear()
    gfx.fillStyle(0x33cc33)
    gfx.fillRoundedRect(0, 0, 24, 24, 4)
    gfx.generateTexture('enemy-goblin', 24, 24)

    gfx.clear()
    gfx.fillStyle(0x228822)
    gfx.fillRoundedRect(0, 0, 32, 32, 4)
    gfx.generateTexture('enemy-orc', 32, 32)

    gfx.clear()
    gfx.fillStyle(0x885522)
    gfx.fillRoundedRect(0, 0, 40, 40, 6)
    gfx.generateTexture('enemy-troll', 40, 40)

    gfx.clear()
    gfx.fillStyle(0x888888)
    gfx.fillRoundedRect(0, 0, 30, 30, 4)
    gfx.generateTexture('enemy-werewolf', 30, 30)

    gfx.clear()
    gfx.fillStyle(0xdddddd)
    gfx.fillRoundedRect(0, 0, 28, 28, 4)
    gfx.generateTexture('enemy-skeleton', 28, 28)

    // Ice block (cyan with staff shape inside)
    gfx.clear()
    gfx.fillStyle(0x00aacc, 0.8)
    gfx.fillRoundedRect(0, 0, 50, 50, 6)
    gfx.fillStyle(0xffffff)
    gfx.fillRect(22, 8, 6, 30)
    gfx.fillCircle(25, 6, 5)
    gfx.generateTexture('ice-block', 50, 50)

    // Orb: double-shot (orange/gold glowing orb)
    gfx.clear()
    gfx.fillStyle(0xcc6600, 0.4)
    gfx.fillCircle(12, 12, 12)
    gfx.fillStyle(0xff9900, 0.8)
    gfx.fillCircle(12, 12, 9)
    gfx.fillStyle(0xffcc44, 1)
    gfx.fillCircle(12, 12, 5)
    gfx.generateTexture('orb-double-shot', 24, 24)

    // Orb: heal (green glowing orb)
    gfx.clear()
    gfx.fillStyle(0x006622, 0.4)
    gfx.fillCircle(12, 12, 12)
    gfx.fillStyle(0x00cc44, 0.8)
    gfx.fillCircle(12, 12, 9)
    gfx.fillStyle(0x66ff88, 1)
    gfx.fillCircle(12, 12, 5)
    gfx.generateTexture('orb-heal', 24, 24)

    // Particle (tiny white circle)
    gfx.clear()
    gfx.fillStyle(0xffffff)
    gfx.fillCircle(2, 2, 2)
    gfx.generateTexture('particle', 4, 4)

    // --- Flat background ---
    gfx.clear()

    // Dark void background
    gfx.fillStyle(0x0a0520)
    gfx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

    // The stone path (flat rectangle)
    const pathTop = PATH_PADDING_TOP
    const pathBot = PATH_PADDING_TOP + PATH_HEIGHT

    gfx.fillStyle(0x2a1a3e)
    gfx.fillRect(PATH_LEFT_X - 30, pathTop, PATH_RIGHT_X - PATH_LEFT_X + 40, PATH_HEIGHT)

    // Draw lane dividers (horizontal lines)
    gfx.lineStyle(1, 0x3a2a4e, 0.6)
    for (let i = 1; i < LANE_COUNT; i++) {
      const y = pathTop + i * LANE_HEIGHT
      gfx.lineBetween(PATH_LEFT_X - 30, y, PATH_RIGHT_X + 10, y)
    }

    // Vertical cross-lines for stone brick feel (evenly spaced)
    gfx.lineStyle(1, 0x3a2a4e, 0.4)
    const pathWidth = PATH_RIGHT_X - PATH_LEFT_X + 40
    for (let i = 1; i < 12; i++) {
      const x = (PATH_LEFT_X - 30) + (i / 12) * pathWidth
      gfx.lineBetween(x, pathTop, x, pathBot)
    }

    // Edge glow on path borders (top and bottom)
    gfx.lineStyle(2, 0x6644aa, 0.35)
    gfx.lineBetween(PATH_LEFT_X - 30, pathTop, PATH_RIGHT_X + 10, pathTop)
    gfx.lineBetween(PATH_LEFT_X - 30, pathBot, PATH_RIGHT_X + 10, pathBot)

    // Subtle gradient darkening above and below the path
    for (let i = 0; i < 20; i++) {
      const alpha = 1 - i / 20
      gfx.fillStyle(0x1a0a2e, alpha * 0.5)
      gfx.fillRect(0, pathTop - 20 + i, GAME_WIDTH, 1)
      gfx.fillRect(0, pathBot + i, GAME_WIDTH, 1)
    }

    gfx.generateTexture('bg-iso', GAME_WIDTH, GAME_HEIGHT)

    gfx.destroy()
  }
}
