import { CalendarCheck, type LucideIcon, Mail, Receipt } from 'lucide-react'

export interface SuiteApp {
  id: string
  name: string
  url: string
  icon: LucideIcon
}

/** Every app in the suite, in the order the switcher shows them. */
export const APPS = [
  { id: 'roster', name: 'Roster', url: 'https://roster.crunchyapple.xyz/', icon: CalendarCheck },
  { id: 'bills', name: 'Bill tracker', url: 'https://bills.crunchyapple.xyz/', icon: Receipt },
  { id: 'mail', name: 'Mail', url: 'https://mail.crunchyapple.xyz/', icon: Mail },
] as const satisfies readonly SuiteApp[]

export type AppId = (typeof APPS)[number]['id']
