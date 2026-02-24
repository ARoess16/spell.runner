import Phaser from 'phaser'
import { TextureGenerator } from '../utils/TextureGenerator'

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene')
  }

  preload(): void {
    // --- Wizard sprite sheets (1280x1280, 5x5 grid, 256x256 per frame) ---
    const wizardFrameConfig = { frameWidth: 256, frameHeight: 256 }
    this.load.spritesheet('wizard-idle', 'assets/sprites/Wizard-idle-v1.png', wizardFrameConfig)
    this.load.spritesheet('wizard-walk', 'assets/sprites/Wizard-walk-v1.png', wizardFrameConfig)
    this.load.spritesheet('wizard-run', 'assets/sprites/Wizard-run-v1.png', wizardFrameConfig)

    // --- Bad guy A = Goblin (4096x4096, 8x8 grid, 512x512 per frame) ---
    const enemyLargeFrameConfig = { frameWidth: 512, frameHeight: 512 }
    this.load.spritesheet('goblin-idle', 'assets/sprites/Bad guy A-idle-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('goblin-walk', 'assets/sprites/Bad guy A-walk-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('goblin-run', 'assets/sprites/Bad guy A-run-v1.png', enemyLargeFrameConfig)

    // --- Bad guy B = Troll (4096x4096, 8x8 grid, 512x512 per frame) ---
    this.load.spritesheet('troll-idle', 'assets/sprites/Bad guy B-idle-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('troll-walk', 'assets/sprites/Bad guy B-walk-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('troll-run', 'assets/sprites/Bad guy B-run-v1.png', enemyLargeFrameConfig)

    // --- Boss A = Orc (4096x4096, 8x8 grid, 512x512 per frame) ---
    this.load.spritesheet('orc-idle', 'assets/sprites/Boss A-idle-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('orc-walk', 'assets/sprites/Boss A-walk-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('orc-run', 'assets/sprites/Boss A-run-v1.png', enemyLargeFrameConfig)

    // --- Bad guy C = Skeleton (4096x4096, 8x8 grid, 512x512 per frame) ---
    this.load.spritesheet('skeleton-idle', 'assets/sprites/Bad guy C-idle-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('skeleton-walk', 'assets/sprites/Bad guy C-walk-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('skeleton-run', 'assets/sprites/Bad guy C-run-v1.png', enemyLargeFrameConfig)

    // --- Bad guy D = Werewolf (4096x4096 / walk is 4096x3584, 512x512 per frame) ---
    this.load.spritesheet('werewolf-idle', 'assets/sprites/Bad guy D-idle-v1.png', enemyLargeFrameConfig)
    this.load.spritesheet('werewolf-walk', 'assets/sprites/Bad guy D-walk-v2.png', enemyLargeFrameConfig)
    this.load.spritesheet('werewolf-run', 'assets/sprites/Bad guy D-run-v1.png', enemyLargeFrameConfig)

    // --- Ice block sprite sheet (1280x1280, 5x5 grid, 256x256 per frame) ---
    this.load.spritesheet('ice-block-sprite', 'assets/sprites/Ice-spritesheet.png', wizardFrameConfig)

    // --- Background ---
    this.load.image('forest-bg', 'assets/sprites/forestbg.png')
  }

  create(): void {
    // Generate placeholder textures for entities without sprites
    TextureGenerator.generateAll(this)

    // --- Create animations ---

    // Wizard animations (25 frames each, 5x5)
    this.anims.create({
      key: 'wizard-idle-anim',
      frames: this.anims.generateFrameNumbers('wizard-idle', { start: 0, end: 24 }),
      frameRate: 10,
      repeat: -1,
    })

    this.anims.create({
      key: 'wizard-walk-anim',
      frames: this.anims.generateFrameNumbers('wizard-walk', { start: 0, end: 24 }),
      frameRate: 12,
      repeat: -1,
    })

    this.anims.create({
      key: 'wizard-run-anim',
      frames: this.anims.generateFrameNumbers('wizard-run', { start: 0, end: 24 }),
      frameRate: 16,
      repeat: -1,
    })

    // Goblin animations (64 frames each, 8x8)
    this.anims.create({
      key: 'goblin-idle-anim',
      frames: this.anims.generateFrameNumbers('goblin-idle', { start: 0, end: 63 }),
      frameRate: 12,
      repeat: -1,
    })

    this.anims.create({
      key: 'goblin-walk-anim',
      frames: this.anims.generateFrameNumbers('goblin-walk', { start: 0, end: 63 }),
      frameRate: 14,
      repeat: -1,
    })

    this.anims.create({
      key: 'goblin-run-anim',
      frames: this.anims.generateFrameNumbers('goblin-run', { start: 0, end: 63 }),
      frameRate: 18,
      repeat: -1,
    })

    // Troll animations (64 frames each, 8x8)
    this.anims.create({
      key: 'troll-idle-anim',
      frames: this.anims.generateFrameNumbers('troll-idle', { start: 0, end: 63 }),
      frameRate: 10,
      repeat: -1,
    })

    this.anims.create({
      key: 'troll-walk-anim',
      frames: this.anims.generateFrameNumbers('troll-walk', { start: 0, end: 63 }),
      frameRate: 12,
      repeat: -1,
    })

    this.anims.create({
      key: 'troll-run-anim',
      frames: this.anims.generateFrameNumbers('troll-run', { start: 0, end: 63 }),
      frameRate: 16,
      repeat: -1,
    })

    // Orc (Boss A) animations (64 frames each, 8x8)
    this.anims.create({
      key: 'orc-idle-anim',
      frames: this.anims.generateFrameNumbers('orc-idle', { start: 0, end: 63 }),
      frameRate: 10,
      repeat: -1,
    })

    this.anims.create({
      key: 'orc-walk-anim',
      frames: this.anims.generateFrameNumbers('orc-walk', { start: 0, end: 63 }),
      frameRate: 12,
      repeat: -1,
    })

    this.anims.create({
      key: 'orc-run-anim',
      frames: this.anims.generateFrameNumbers('orc-run', { start: 0, end: 63 }),
      frameRate: 16,
      repeat: -1,
    })

    // Skeleton (Bad guy C) animations (64 frames each, 8x8)
    this.anims.create({
      key: 'skeleton-idle-anim',
      frames: this.anims.generateFrameNumbers('skeleton-idle', { start: 0, end: 63 }),
      frameRate: 10,
      repeat: -1,
    })

    this.anims.create({
      key: 'skeleton-walk-anim',
      frames: this.anims.generateFrameNumbers('skeleton-walk', { start: 0, end: 63 }),
      frameRate: 12,
      repeat: -1,
    })

    this.anims.create({
      key: 'skeleton-run-anim',
      frames: this.anims.generateFrameNumbers('skeleton-run', { start: 0, end: 63 }),
      frameRate: 16,
      repeat: -1,
    })

    // Werewolf (Bad guy D) animations (64 frames, walk is 56 frames due to 8x7 sheet)
    this.anims.create({
      key: 'werewolf-idle-anim',
      frames: this.anims.generateFrameNumbers('werewolf-idle', { start: 0, end: 63 }),
      frameRate: 10,
      repeat: -1,
    })

    this.anims.create({
      key: 'werewolf-walk-anim',
      frames: this.anims.generateFrameNumbers('werewolf-walk', { start: 0, end: 55 }),
      frameRate: 12,
      repeat: -1,
    })

    this.anims.create({
      key: 'werewolf-run-anim',
      frames: this.anims.generateFrameNumbers('werewolf-run', { start: 0, end: 63 }),
      frameRate: 16,
      repeat: -1,
    })

    // Ice block animation (25 frames, 5x5)
    this.anims.create({
      key: 'ice-block-anim',
      frames: this.anims.generateFrameNumbers('ice-block-sprite', { start: 0, end: 24 }),
      frameRate: 10,
      repeat: -1,
    })

    this.scene.start('MainMenuScene')
  }
}
