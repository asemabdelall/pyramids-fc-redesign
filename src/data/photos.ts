// Generated from Wikimedia Commons file pages. Every photo used on the site is listed here.
export type Credit = { key: string; label: string; author: string; license: string; page: string }
import credits from './photos.json'
export const photoCredits = credits as Credit[]
export const credit = (key: string) => photoCredits.find((c) => c.key === key)
