export const CAREERS = [
  'frontend',
  'backend',
  'data',
  'ai',
  'security',
  'devops',
  'qa',
  'gamedev',
  'uiux',
] as const

export type Career = (typeof CAREERS)[number]
export type Points = Partial<Record<Career, number>>
export interface Answer {
  text: string
  points: Points
}
export interface Question {
  text: string
  answers: Answer[]
}

export interface CareerInfo {
  title: string
  description: string
  activities: string[]
}

/** Perfil público do GitHub, opcional, usado só para personalizar a tela. */
export interface Profile {
  login: string
  name: string
  avatarUrl: string
}
