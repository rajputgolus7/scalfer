// Deno edge function. Secrets are read from env — never shipped to the browser.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' }
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } })
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405)
  let b: Record<string, string>
  try { b = await req.json() } catch { return json({ ok: false, error: 'Invalid JSON' }, 400) }
  const clean = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)
  const e = { name: clean(b.name, 120), phone: clean(b.phone, 20), email: clean(b.email, 160), service: clean(b.service, 60), budget: clean(b.budget, 60), message: clean(b.message, 3000), client_key: clean(b.client_key, 64) || null }
  if (e.name.length < 2 || !/^\S+@\S+\.\S+$/.test(e.email) || !/^[+\d][\d\s-]{8,14}$/.test(e.phone) || !e.service || !e.budget || e.message.length < 10)
    return json({ ok: false, error: 'Invalid form data' }, 400)

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data: row, error } = await db.from('enquiries').insert(e).select('id').single()
  if (error) {
    if (error.code === '23505') return json({ ok: true, duplicate: true, whatsapp: 'unknown' }) // already stored
    return json({ ok: false, error: 'Could not save enquiry' }, 500)
  }

  // Email (Resend)
  let emailSent = false
  const rk = Deno.env.get('RESEND_API_KEY')
  if (rk) {
    const to = (Deno.env.get('NOTIFY_EMAILS') ?? 'contact@scalfer.com,business@scalfer.com').split(',').map((s) => s.trim())
    const html = `<h2>New Project Enquiry — SCALFER</h2><p><b>Name:</b> ${esc(e.name)}<br><b>Phone:</b> ${esc(e.phone)}<br><b>Email:</b> ${esc(e.email)}<br><b>Service:</b> ${esc(e.service)}<br><b>Budget:</b> ${esc(e.budget)}</p><p>${esc(e.message).replace(/\n/g, '<br>')}</p>`
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${rk}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: Deno.env.get('RESEND_FROM') ?? 'SCALFER <onboarding@resend.dev>', to, reply_to: e.email, subject: 'New Project Enquiry — SCALFER', html }),
    }).catch(() => null)
    emailSent = !!r?.ok
  }

  // WhatsApp Cloud API (template message — required for business-initiated messages)
  let wa = 'not_configured'
  const tok = Deno.env.get('WA_TOKEN'), pid = Deno.env.get('WA_PHONE_NUMBER_ID'), tpl = Deno.env.get('WA_TEMPLATE_NAME')
  if (tok && pid && tpl) {
    const nums = (Deno.env.get('WA_RECIPIENTS') ?? '916284823649,918789227328').split(',').map((s) => s.trim())
    const results = await Promise.all(nums.map((to) => fetch(`https://graph.facebook.com/v21.0/${pid}/messages`, {
      method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'template', template: { name: tpl, language: { code: 'en' },
        components: [{ type: 'body', parameters: [e.name, e.phone, e.service, e.budget].map((text) => ({ type: 'text', text })) }] } }),
    }).then((r) => r.ok).catch(() => false)))
    wa = results.every(Boolean) ? 'sent' : results.some(Boolean) ? 'partial' : 'failed'
  }
  await db.from('enquiries').update({ email_sent: emailSent, whatsapp_status: wa }).eq('id', row.id)
  return json({ ok: true, email: emailSent, whatsapp: wa })
})
