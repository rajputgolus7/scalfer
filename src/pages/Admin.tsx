import { useEffect, useMemo, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, supabaseReady } from '../lib/supabase'
import { SERVICE_OPTIONS, BUDGET_OPTIONS } from '../data'

const STATUSES = ['New', 'Contacted', 'In Progress', 'Converted', 'Rejected'] as const
interface Enquiry {
  id: string; created_at: string; name: string; phone: string; email: string
  service: string; budget: string; message: string; status: string; notes: string | null
}

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null), [ready, setReady] = useState(false)
  const [rows, setRows] = useState<Enquiry[]>([]), [msg, setMsg] = useState('')
  const [q, setQ] = useState(''), [fs, setFs] = useState(''), [fb, setFb] = useState('')

  useEffect(() => {
    if (!supabase) { setReady(true); return }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true) })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])
  const load = async () => {
    if (!supabase) return
    const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false })
    if (error) setMsg(error.message); else { setRows(data as Enquiry[]); setMsg(data.length ? '' : 'No enquiries yet.') }
  }
  useEffect(() => { if (session) void load() }, [session])
  const login = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); if (!supabase) return
    const f = new FormData(e.currentTarget)
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('password')) })
    if (error) setMsg(error.message)
  }
  const update = async (id: string, patch: Partial<Pick<Enquiry, 'status' | 'notes'>>) => {
    if (!supabase) return
    const { error } = await supabase.from('enquiries').update(patch).eq('id', id)
    if (error) setMsg(error.message); else setRows((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  }
  const shown = useMemo(() => rows.filter((r) =>
    (!fs || r.service === fs) && (!fb || r.budget === fb) &&
    (!q || [r.name, r.email, r.phone, r.message].join(' ').toLowerCase().includes(q.toLowerCase()))), [rows, q, fs, fb])
  const count = (s: string) => rows.filter((r) => r.status === s).length

  const shell = 'min-h-screen bg-ink text-white p-6 md:p-10'
  if (!ready) return <div className={shell}>Loading…</div>
  if (!supabaseReady) return <div className={shell}>Backend not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.</div>
  if (!session) return (
    <div className={`${shell} grid place-items-center`}>
      <form onSubmit={login} className="card p-8 w-full max-w-sm space-y-4">
        <img src="/logo-900.png" alt="SCALFER" className="h-10 w-auto" />
        <h1 className="font-display text-xl font-bold">Admin</h1>
        <input name="email" type="email" required placeholder="Email" className="field" />
        <input name="password" type="password" required placeholder="Password" className="field" />
        <button className="btn btn-solid w-full">Sign in</button>
        {msg && <p className="text-sm text-soft">{msg}</p>}
      </form>
    </div>
  )
  return (
    <div className={shell}><div className="mx-auto max-w-7xl">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Enquiries</h1>
        <button className="btn btn-ghost !py-2" onClick={() => supabase?.auth.signOut()}>Sign out</button>
      </div>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-3">
        <Stat label="Total" v={rows.length} />{STATUSES.map((s) => <Stat key={s} label={s} v={count(s)} />)}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <input className="field !w-64" placeholder="Search name, email, phone…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="field !w-52" value={fs} onChange={(e) => setFs(e.target.value)}><option value="">All services</option>{SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        <select className="field !w-52" value={fb} onChange={(e) => setFb(e.target.value)}><option value="">All budgets</option>{BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
      </div>
      {msg && <p className="mt-4 text-soft text-sm">{msg}</p>}
      <div className="mt-6 space-y-4">
        {shown.map((r) => (
          <article key={r.id} className="card p-5 grid md:grid-cols-3 gap-4">
            <div>
              <p className="font-bold">{r.name}</p>
              <p className="text-sm text-soft">{r.phone} · {r.email}</p>
              <p className="text-xs text-muted mt-1">{new Date(r.created_at).toLocaleString()}</p>
              <p className="text-sm mt-2">{r.service} · {r.budget}</p>
            </div>
            <p className="text-sm text-soft whitespace-pre-wrap">{r.message}</p>
            <div className="space-y-2">
              <select className="field" value={r.status} onChange={(e) => void update(r.id, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
              <textarea className="field text-sm" placeholder="Internal notes" defaultValue={r.notes ?? ''} onBlur={(e) => { if (e.target.value !== (r.notes ?? '')) void update(r.id, { notes: e.target.value }) }} />
            </div>
          </article>
        ))}
      </div>
    </div></div>
  )
}
const Stat = ({ label, v }: { label: string; v: number }) => <div className="card p-4"><p className="text-xs text-muted">{label}</p><p className="font-display text-2xl font-bold">{v}</p></div>
