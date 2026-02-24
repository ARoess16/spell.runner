import Phaser from 'phaser'
import { Wizard } from '../entities/Wizard'
import { WIZARD_MOVE_SPEED, PATH_PADDING_TOP, PATH_HEIGHT } from '../data/gameConstants'

export class InputSystem {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | undefined
  private keyW: Phaser.Input.Keyboard.Key | undefined
  private keyS: Phaser.Input.Keyboard.Key | undefined
  private wizard: Wizard
  private isDragging: boolean = false
  private pointerStartY: number = 0
  private wizardStartY: number = 0
  private pathMinY: number
  private pathMaxY: number

  constructor(scene: Phaser.Scene, wizard: Wizard) {
    this.wizard = wizard

    this.pathMinY = PATH_PADDING_TOP + 28
    this.pathMaxY = PATH_PADDING_TOP + PATH_HEIGHT - 28

    if (scene.input.keyboard) {
      this.cursors = scene.input.keyboard.createCursorKeys()
      this.keyW = scene.input.keyboard.addKey('W')
      this.keyS = scene.input.keyboard.addKey('S')
    }

    scene.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true
      this.pointerStartY = pointer.y
      this.wizardStartY = this.wizard.y
    })

    scene.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return
      const deltaY = pointer.y - this.pointerStartY
      const newY = Phaser.Math.Clamp(
        this.wizardStartY + deltaY,
        this.pathMinY,
        this.pathMaxY,
      )
      this.wizard.y = newY
    })

    scene.input.on('pointerup', () => {
      this.isDragging = false
    })
  }

  update(): void {
    if (this.isDragging) {
      this.wizard.setVelocityY(0)
      return
    }

    let vy = 0
    if (this.cursors?.up.isDown || this.keyW?.isDown) {
      vy = -WIZARD_MOVE_SPEED
    } else if (this.cursors?.down.isDown || this.keyS?.isDown) {
      vy = WIZARD_MOVE_SPEED
    }
    this.wizard.setVelocityY(vy)
    this.wizard.setVelocityX(0)
  }
}
