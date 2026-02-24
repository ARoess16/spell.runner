import Phaser from 'phaser'

export class EffectsSystem {
  private scene: Phaser.Scene

  constructor(scene: Phaser.Scene) {
    this.scene = scene
  }

  spawnDamageNumber(x: number, y: number, damage: number): void {
    const text = this.scene.add.text(x, y, `-${damage}`, {
      fontSize: '14px',
      color: '#ffff00',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 2,
    }).setOrigin(0.5).setDepth(20)

    this.scene.tweens.add({
      targets: text,
      y: y - 40,
      alpha: 0,
      duration: 600,
      onComplete: () => text.destroy(),
    })
  }

  spawnBuffText(x: number, y: number, label: string, color: string): void {
    const text = this.scene.add.text(x, y, label, {
      fontSize: '16px',
      color,
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(30)

    this.scene.tweens.add({
      targets: text,
      y: y - 50,
      alpha: 0,
      scale: 1.4,
      duration: 800,
      onComplete: () => text.destroy(),
    })
  }

  spawnDeathEffect(x: number, y: number): void {
    const emitter = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 50, max: 150 },
      lifespan: 400,
      quantity: 8,
      scale: { start: 0.8, end: 0 },
      emitting: false,
    })
    emitter.explode()
    this.scene.time.delayedCall(500, () => emitter.destroy())
  }

  spawnShatterEffect(x: number, y: number): void {
    const emitter = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 80, max: 200 },
      lifespan: 600,
      quantity: 16,
      scale: { start: 1, end: 0 },
      tint: [0x00ccff, 0x00ffff, 0xffffff],
      emitting: false,
    })
    emitter.explode()
    this.scene.time.delayedCall(700, () => emitter.destroy())

    // "NEW SPELL!" text
    const label = this.scene.add.text(x, y, 'NEW SPELL!', {
      fontSize: '22px',
      color: '#00ffff',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 4,
    }).setOrigin(0.5).setDepth(30)

    this.scene.tweens.add({
      targets: label,
      y: y - 60,
      alpha: 0,
      scale: 1.5,
      duration: 1000,
      onComplete: () => label.destroy(),
    })
  }
}
