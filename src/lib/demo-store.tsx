import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { seedData } from './fixtures'
import type {
  Activity,
  ActivityAction,
  ActivityKind,
  DemoData,
  EmergencyCard,
  MedRecord,
  Medicine,
  Member,
  Prescription,
  PrivacySettings,
  Session,
} from './types'

const DATA_KEY = 'medirecord-demo-v1'
const SESSION_KEY = 'medirecord-session'
const ACCOUNTS_KEY = 'medirecord-accounts'

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

export function todayKey(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

type Collections = {
  records: MedRecord
  prescriptions: Prescription
  medicines: Medicine
  members: Member
}
type CollectionName = keyof Collections

const KIND: Record<CollectionName, ActivityKind> = {
  records: 'record',
  prescriptions: 'prescription',
  medicines: 'medicine',
  members: 'member',
}

function labelOf(name: CollectionName, item: Collections[CollectionName]) {
  if (name === 'records') return (item as MedRecord).title
  if (name === 'prescriptions') return (item as Prescription).doctor
  return (item as Medicine | Member).name
}

type StoredAccount = { name: string; identifier: string; passHash: string }

async function hash(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

type Store = {
  ready: boolean
  data: DemoData
  session: Session | null
  upsert: <K extends CollectionName>(name: K, item: Collections[K]) => 'added' | 'updated'
  remove: (name: CollectionName, id: string) => void
  toggleDose: (medicineId: string, time: string) => boolean
  saveEmergency: (card: EmergencyCard) => void
  savePrivacy: (p: PrivacySettings) => void
  resetDemo: () => void
  startDemo: () => void
  signup: (name: string, identifier: string, password: string) => Promise<{ ok: boolean; error?: string }>
  login: (identifier: string, password: string) => Promise<{ ok: boolean; error?: string }>
  updateProfile: (name: string, identifier: string) => void
  logout: () => void
}

const StoreContext = createContext<Store | null>(null)

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [data, setData] = useState<DemoData>(() => seedData())
  const [session, setSession] = useState<Session | null>(null)
  const loaded = useRef(false)
  const dataRef = useRef(data)
  useEffect(() => {
    dataRef.current = data
  }, [data])

  // Read browser storage after mount so server and client HTML match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DATA_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as DemoData
        if (parsed && parsed.version === 1) setData({ ...seedData(), ...parsed })
      }
      const s = window.localStorage.getItem(SESSION_KEY)
      if (s) setSession(JSON.parse(s) as Session)
    } catch {
      // Corrupt storage: fall back to fresh sample data.
    }
    loaded.current = true
    setReady(true)
  }, [])

useEffect(() => {
  if (!ready) return

  try {
    window.localStorage.setItem(DATA_KEY, JSON.stringify(data))
  } catch {
    // Storage full or unavailable; the demo keeps working in memory.
  }
}, [data, ready])
  const persistSession = useCallback((s: Session | null) => {
    setSession(s)
    if (s) window.localStorage.setItem(SESSION_KEY, JSON.stringify(s))
    else window.localStorage.removeItem(SESSION_KEY)
  }, [])

  const log = (d: DemoData, kind: ActivityKind, action: ActivityAction, label: string): Activity[] =>
    [{ id: uid(), kind, action, label, at: Date.now() }, ...d.activity].slice(0, 30)

  const upsert = useCallback(<K extends CollectionName>(name: K, item: Collections[K]) => {
    const result: 'added' | 'updated' = (dataRef.current[name] as Collections[K][]).some((x) => x.id === item.id)
      ? 'updated'
      : 'added'
    setData((d) => {
      const list = d[name] as Collections[K][]
      const exists = list.some((x) => x.id === item.id)
      const next = exists ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list]
      const extra: Partial<DemoData> = {}
      if (name === 'members' && !exists) {
        extra.privacy = { ...d.privacy, memberVisibility: { ...d.privacy.memberVisibility, [item.id]: 'limited' } }
      }
      return { ...d, ...extra, [name]: next, activity: log(d, KIND[name], exists ? 'updated' : 'added', labelOf(name, item)) }
    })
    return result
  }, [])

  const remove = useCallback((name: CollectionName, id: string) => {
    setData((d) => {
      const list = d[name] as Collections[CollectionName][]
      const item = list.find((x) => x.id === id)
      if (!item) return d
      const next: DemoData = { ...d, [name]: list.filter((x) => x.id !== id) }
      if (name === 'members') {
        next.records = d.records.filter((r) => r.memberId !== id)
        next.prescriptions = d.prescriptions.filter((r) => r.memberId !== id)
        next.medicines = d.medicines.filter((r) => r.memberId !== id)
      }
      next.activity = log(d, KIND[name], 'deleted', labelOf(name, item))
      return next
    })
  }, [])

  const toggleDose = useCallback((medicineId: string, time: string) => {
    const key = todayKey()
    const slot = `${medicineId}@${time}`
    const nowDone = !(dataRef.current.doseLog[key] ?? []).includes(slot)
    setData((d) => {
      const list = d.doseLog[key] ?? []
      const done = list.includes(slot)
      const med = d.medicines.find((m) => m.id === medicineId)
      return {
        ...d,
        doseLog: { [key]: done ? list.filter((x) => x !== slot) : [...list, slot] },
        activity: log(d, 'dose', done ? 'undone' : 'completed', `${med?.name ?? ''} · ${time}`),
      }
    })
    return nowDone
  }, [])

  const saveEmergency = useCallback((card: EmergencyCard) => {
    setData((d) => ({ ...d, emergency: card, activity: log(d, 'emergency', 'updated', card.name) }))
  }, [])

  const savePrivacy = useCallback((p: PrivacySettings) => {
    setData((d) => ({ ...d, privacy: p }))
  }, [])

  const resetDemo = useCallback(() => setData(seedData()), [])

  const startDemo = useCallback(() => {
    persistSession({ name: 'Riya Sharma', identifier: 'demo@medirecord.demo', mode: 'demo', since: Date.now() })
  }, [persistSession])

  const readAccounts = (): StoredAccount[] => {
    try {
      return JSON.parse(window.localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as StoredAccount[]
    } catch {
      return []
    }
  }

  const signup = useCallback(
    async (name: string, identifier: string, password: string) => {
      const id = identifier.trim().toLowerCase()
      const accounts = readAccounts()
      if (accounts.some((a) => a.identifier === id))
        return { ok: false, error: 'An account with this email or mobile already exists in this browser. Please log in.' }
      accounts.push({ name: name.trim(), identifier: id, passHash: await hash(password) })
      window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
      persistSession({ name: name.trim(), identifier: id, mode: 'local', since: Date.now() })
      return { ok: true }
    },
    [persistSession],
  )

  const login = useCallback(
    async (identifier: string, password: string) => {
      const id = identifier.trim().toLowerCase()
      const acc = readAccounts().find((a) => a.identifier === id)
      if (!acc) return { ok: false, error: 'No demo account found for this email or mobile in this browser. Sign up first or use the demo account.' }
      if (acc.passHash !== (await hash(password))) return { ok: false, error: 'Incorrect password. Please try again.' }
      persistSession({ name: acc.name, identifier: acc.identifier, mode: 'local', since: Date.now() })
      return { ok: true }
    },
    [persistSession],
  )

  const updateProfile = useCallback(
    (name: string, identifier: string) => {
      if (!session) return
      persistSession({ ...session, name, identifier })
    },
    [session, persistSession],
  )

  const logout = useCallback(() => persistSession(null), [persistSession])

  const value = useMemo<Store>(
    () => ({ ready, data, session, upsert, remove, toggleDose, saveEmergency, savePrivacy, resetDemo, startDemo, signup, login, updateProfile, logout }),
    [ready, data, session, upsert, remove, toggleDose, saveEmergency, savePrivacy, resetDemo, startDemo, signup, login, updateProfile, logout],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useDemo() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useDemo must be used inside DemoStoreProvider')
  return ctx
}

/** Today's doses for active medicines, sorted by time. */
export function useTodayDoses() {
  const { data } = useDemo()
  return useMemo(() => {
    const done = new Set(data.doseLog[todayKey()] ?? [])
    return data.medicines
      .filter((m) => m.active)
      .flatMap((m) => m.times.map((time) => ({ med: m, time, done: done.has(`${m.id}@${time}`) })))
      .sort((a, b) => a.time.localeCompare(b.time))
  }, [data.medicines, data.doseLog])
}
