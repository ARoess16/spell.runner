import { Wizard } from '../entities/Wizard'
import { useGameStore } from '@/stores/gameStore'
import { STAFF_DEFS, STAFF_ORDER } from '../data/staffDefs'

export class StaffSystem {
  private wizard: Wizard
  private store: ReturnType<typeof useGameStore>

  constructor(wizard: Wizard) {
    this.wizard = wizard
    this.store = useGameStore()
    this.applyStaff('firebolt')
  }

  acquireStaff(staffKey: string): void {
    this.applyStaff(staffKey)
  }

  private applyStaff(staffKey: string): void {
    const def = STAFF_DEFS[staffKey]
    if (!def) return
    this.wizard.setStaff(def)
    this.store.setStaff({
      name: def.name,
      color: def.color,
      damage: def.damage,
    })
  }
}
