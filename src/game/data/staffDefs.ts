export interface StaffDefinition {
  key: string
  name: string
  damage: number
  projectileSpeed: number
  projectileTexture: string
  color: number
  aoe: boolean
  aoeRadius: number
  chain: boolean
  chainCount: number
}

export const STAFF_ORDER: string[] = [
  'firebolt',
  'flame-staff',
  'frost-lance',
  'chain-lightning',
  'meteor-staff',
]

export const STAFF_DEFS: Record<string, StaffDefinition> = {
  'firebolt': {
    key: 'firebolt',
    name: 'Firebolt',
    damage: 10,
    projectileSpeed: 400,
    projectileTexture: 'projectile-firebolt',
    color: 0xff4400,
    aoe: false,
    aoeRadius: 0,
    chain: false,
    chainCount: 0,
  },
  'flame-staff': {
    key: 'flame-staff',
    name: 'Flame Staff',
    damage: 18,
    projectileSpeed: 450,
    projectileTexture: 'projectile-flame',
    color: 0xff6600,
    aoe: true,
    aoeRadius: 60,
    chain: false,
    chainCount: 0,
  },
  'frost-lance': {
    key: 'frost-lance',
    name: 'Frost Lance',
    damage: 25,
    projectileSpeed: 500,
    projectileTexture: 'projectile-frost',
    color: 0x00ccff,
    aoe: false,
    aoeRadius: 0,
    chain: false,
    chainCount: 0,
  },
  'chain-lightning': {
    key: 'chain-lightning',
    name: 'Chain Lightning',
    damage: 22,
    projectileSpeed: 550,
    projectileTexture: 'projectile-lightning',
    color: 0xffff00,
    aoe: false,
    aoeRadius: 0,
    chain: true,
    chainCount: 3,
  },
  'meteor-staff': {
    key: 'meteor-staff',
    name: 'Meteor Staff',
    damage: 35,
    projectileSpeed: 350,
    projectileTexture: 'projectile-meteor',
    color: 0xff2200,
    aoe: true,
    aoeRadius: 100,
    chain: false,
    chainCount: 0,
  },
}
