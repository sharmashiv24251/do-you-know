export type IconName =
  | 'ChefHat'
  | 'Knife'
  | 'Whisk'
  | 'WineGlass'
  | 'Clipboard'
  | 'Shaker'
  | 'Headset'
  | 'Star'

export type Role = {
  id: string
  label: string
  icon: IconName
  count: number
}

export type Talent = {
  id: string
  name: string
  initials: string
  role: string
  roleId: string
  years: number
  venues: string[]
  rate: number
  rating: number
  reviews: number
  availableToday: boolean
  availableDay?: string
  specialties: string[]
  bio: string
}
