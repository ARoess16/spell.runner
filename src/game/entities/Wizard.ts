import Phaser from 'phaser'
import { StaffDefinition, STAFF_DEFS } from '../data/staffDefs'
import { BASE_FIRE_RATE, PATH_PADDING_TOP, PATH_HEIGHT } from '../data/gameConstants'

/** Desired display size for the wizard (pixels) */
const WIZARD_DISPLAY_SIZE = 80
/** Wizard sprite frame size */
const WIZARD_FRAME_SIZE = 256

export class Wizard extends Phaser.Physics.Arcade.Sprite {
  private fireTimer: number = 0
  private fireRate: number = BASE_FIRE_RATE
  private staffDef: StaffDefinition = STAFF_DEFS['firebolt']
  private onFire: ((x: number, y: number, staff: StaffDefinition) => void) | null = null

  // Flat bounds for wizard vertical movement
  private minY: number
  private maxY: number

  /** Base scale to shrink the 256px frame to WIZARD_DISPLAY_SIZE */
  private baseDisplayScale: number = WIZARD_DISPLAY_SIZE / WIZARD_FRAME_SIZE

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'wizard-idle', 0)
    scene.add.existing(this)
    scene.physics.add.existing(this)

    const body = this.body as Phaser.Physics.Arcade.Body
    body.setAllowGravity(false)
    body.setImmovable(true)

    // Physics body sized to the display area
    const bSize = WIZARD_DISPLAY_SIZE * 0.6
    const bodyInFrame = bSize / this.baseDisplayScale
    const offset = (WIZARD_FRAME_SIZE - bodyInFrame) / 2
    body.setSize(bodyInFrame, bodyInFrame)
    body.setOffset(offset, offset)

    // Clamp to the path area
    this.minY = PATH_PADDING_TOP + 28
    this.maxY = PATH_PADDING_TOP + PATH_HEIGHT - 28

    this.setScale(this.baseDisplayScale)
    this.setDepth(900) // wizard always in front

    // Start idle animation
    this.play('wizard-idle-anim')
  }

  setFireCallback(cb: (x: number, y: number, staff: StaffDefinition) => void): void {
    this.onFire = cb
  }

  update(_time: number, delta: number): void {
    // Clamp to path bounds (vertical)
    this.y = Phaser.Math.Clamp(this.y, this.minY, this.maxY)

    // Play walk animation when moving, idle when stopped
    const vy = this.body?.velocity.y ?? 0
    if (Math.abs(vy) > 10) {
      if (this.anims.currentAnim?.key !== 'wizard-walk-anim') {
        this.play('wizard-walk-anim')
      }
    } else {
      if (this.anims.currentAnim?.key !== 'wizard-idle-anim') {
        this.play('wizard-idle-anim')
      }
    }

    this.fireTimer += delta
    if (this.fireTimer >= this.fireRate) {
      this.fireTimer -= this.fireRate
      if (this.onFire) {
        // Fire to the right of the wizard
        this.onFire(this.x + 40, this.y, this.staffDef)
      }
    }
  }

  setStaff(def: StaffDefinition): void {
    this.staffDef = def
  }

  getStaff(): StaffDefinition {
    return this.staffDef
  }

  setFireRate(rate: number): void {
    this.fireRate = Math.max(80, rate)
  }

  getFireRate(): number {
    return this.fireRate
  }
}
