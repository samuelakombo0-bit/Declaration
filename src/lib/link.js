import { DEFAULT_PLAN, LEGACY_THEMES, OCCASIONS, PLAN_STEPS, THEMES } from './content'

export function encode(value) {
  let binary = ''
  new TextEncoder().encode(JSON.stringify(value)).forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decode(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=')
  const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0))
  return JSON.parse(new TextDecoder().decode(bytes))
}

export function normalizePhone(value) {
  let number = String(value || '').replace(/\D/g, '')
  if (number.startsWith('00')) number = number.slice(2)
  if (number.length === 9 && number.startsWith('0')) number = `242${number}`
  return number
}

export function whatsappUrl(number, message) {
  return `https://wa.me/${normalizePhone(number)}?text=${encodeURIComponent(message)}`
}

const baseUrl = () => `${window.location.origin}${window.location.pathname}`
export const letterUrl = (letter) => `${baseUrl()}#i${encode({ v: 2, ...letter })}`
export const replyUrl = (reply) => `${baseUrl()}#r${encode({ v: 2, ...reply })}`

// Le contenu d'un lien peut avoir été modifié : on ne garde que ce qui a la bonne forme.
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const list = (value, max, length) => (Array.isArray(value) ? value.slice(0, max).map((item) => text(item, length)) : [])

function theme(raw) {
  const index = raw.v === 2 ? raw.t : LEGACY_THEMES[raw.t]
  return THEMES[index] ? index : 0
}

export function normalizeLetter(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('Lettre illisible')
  const names = { c: text(raw.c, 30), p: text(raw.p, 30) }
  if (!names.c || !names.p) throw new Error('Lettre incomplète')

  // Les liens créés avec la première version du site restent lisibles.
  const legacy = raw.v !== 2
  const source = legacy ? { ...raw, o: 'amour', pages: ['', '', '', '', raw.m], q: OCCASIONS.amour.question, plan: raw } : raw
  const plan = Object.fromEntries(
    PLAN_STEPS.map(({ key }) => {
      const options = list(source.plan?.[key], 20, 40).filter(Boolean)
      return [key, options.length ? options : DEFAULT_PLAN[key]]
    }),
  )
  return {
    ...names,
    o: Object.hasOwn(OCCASIONS, source.o) ? source.o : 'amitie',
    w: normalizePhone(source.w).slice(0, 15),
    t: theme(raw),
    mu: [0, 1, 2, 3].includes(source.mu) ? source.mu : 0,
    d: /^\d{4}-\d{2}-\d{2}$/.test(source.d) ? source.d : '',
    q: text(source.q, 90),
    pages: list(source.pages, 5, 220),
    f: list(source.f, 5, 50).filter(Boolean),
    k: text(source.k, 700),
    s: text(source.s, 30) || names.c,
    plan,
  }
}

export function normalizeReply(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('Réponse illisible')
  const reply = { c: text(raw.c, 30), p: text(raw.p, 30), t: theme(raw) }
  if (!reply.c || !reply.p) throw new Error('Réponse incomplète')
  reply.d = Object.fromEntries(PLAN_STEPS.map(({ answer }) => [answer, text(raw.d?.[answer], 40)]))
  return reply
}

export function readLocation() {
  const hash = window.location.hash.slice(1)
  try {
    if (hash.startsWith('i')) return { view: 'read', letter: normalizeLetter(decode(hash.slice(1))) }
    if (hash.startsWith('r')) return { view: 'reply', reply: normalizeReply(decode(hash.slice(1))) }
  } catch (error) {
    console.error('Le lien reçu est invalide.', error)
    return { view: 'broken' }
  }
  return { view: 'home' }
}

export function openingDate(value) {
  if (!value) return null
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDay(value) {
  return openingDate(value).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
}

export function toDay(date) {
  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function nextValentine() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  let date = new Date(today.getFullYear(), 1, 14)
  if (date < today) date = new Date(today.getFullYear() + 1, 1, 14)
  return { day: toDay(date), days: Math.round((date - today) / 86400000) }
}
