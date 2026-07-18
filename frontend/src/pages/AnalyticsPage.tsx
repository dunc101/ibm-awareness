import { usePageTitle } from '../hooks/usePageTitle'
import { useState, useEffect } from 'react'

interface ClickEntry {
  url: string
  text: string
  page: string
  ts: number
}

const HASH = '5762df424551a0dcd7620ed48a8ce48ae4433a575501037a9a556f48f1631724' // sha256 of password + salt — change password below

async function checkPassword(pw: string): Promise<boolean> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw + 'ibm-awareness-salt'))
  const hash = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
  return hash === HASH
}

export default function AnalyticsPage() {
  usePageTitle('Click Analytics', 'Outbound link click tracking for ibm-awareness.org')
  const [clicks, setClicks] = useState<ClickEntry[]>([])
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('ibm_analytics_authed')) {
      setAuthed(true)
    }
  }, [])

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem('ibm_outbound_clicks') || '[]')
      setClicks(data)
    } catch {}
  }, [])

  // Group by URL
  const byUrl = clicks.reduce((acc, c) => {
    const domain = new URL(c.url).hostname.replace('www.', '')
    if (!acc[domain]) acc[domain] = { count: 0, urls: {} as Record<string, number> }
    acc[domain].count++
    acc[domain].urls[c.url] = (acc[domain].urls[c.url] || 0) + 1
    return acc
  }, {} as Record<string, { count: number; urls: Record<string, number> }>)

  // Group by page
  const byPage = clicks.reduce((acc, c) => {
    acc[c.page] = (acc[c.page] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Time range
  const now = Date.now()
  const last24h = clicks.filter(c => now - c.ts < 86400000).length
  const last7d = clicks.filter(c => now - c.ts < 604800000).length

  if (!authed) {
    return (
      <>
        <div className="page-header">
          <h1>Click Analytics</h1>
          <p className="subtitle">Enter password to view analytics</p>
        </div>
        <div className="card" style={{ maxWidth: 400 }}>
          <form onSubmit={async (e) => {
            e.preventDefault()
            const ok = await checkPassword(pw)
            if (ok) {
              sessionStorage.setItem('ibm_analytics_authed', '1')
              setAuthed(true)
            } else {
              setError(true)
              setPw('')
            }
          }}>
            <input
              type="password"
              placeholder="Password"
              value={pw}
              onChange={e => { setPw(e.target.value); setError(false) }}
              style={{ width: '100%', padding: '10px 12px', border: `1px solid ${error ? '#e53e3e' : 'var(--border)'}`, borderRadius: 6, fontSize: 16, marginBottom: 12 }}
            />
            {error && <p style={{ color: '#e53e3e', marginBottom: 12 }}>Incorrect password</p>}
            <button type="submit" style={{ width: '100%', padding: '10px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 6, fontSize: 16, cursor: 'pointer' }}>
              View Analytics
            </button>
          </form>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="page-header">
        <h1>Click Analytics</h1>
        <p className="subtitle">Outbound link clicks tracked on ibm-awareness.org</p>
      </div>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-number">{clicks.length}</div>
          <div className="stat-label">Total Clicks (All Time)</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{last24h}</div>
          <div className="stat-label">Last 24 Hours</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{last7d}</div>
          <div className="stat-label">Last 7 Days</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{Object.keys(byUrl).length}</div>
          <div className="stat-label">Unique Domains</div>
        </div>
      </div>

      <div className="card">
        <h2>Clicks by Domain</h2>
        {Object.entries(byUrl)
          .sort((a, b) => b[1].count - a[1].count)
          .map(([domain, data]) => (
            <div key={domain} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong>{domain}</strong>
                <span style={{ color: 'var(--muted)' }}>{data.count} clicks</span>
              </div>
              <ul style={{ marginTop: 4, paddingLeft: 20 }}>
                {Object.entries(data.urls)
                  .sort((a, b) => b[1] - a[1])
                  .map(([url, count]) => (
                    <li key={url} style={{ fontSize: 14, color: 'var(--muted)' }}>
                      {url.length > 80 ? url.slice(0, 80) + '...' : url} — {count} clicks
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        {Object.keys(byUrl).length === 0 && (
          <p style={{ color: 'var(--muted)' }}>No outbound clicks recorded yet. Click tracking is active — data will appear here as visitors click links.</p>
        )}
      </div>

      <div className="card">
        <h2>Clicks by Page</h2>
        {Object.entries(byPage)
          .sort((a, b) => b[1] - a[1])
          .map(([page, count]) => (
            <div key={page} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
              <code>{page}</code>
              <span style={{ color: 'var(--muted)' }}>{count} clicks</span>
            </div>
          ))}
        {Object.keys(byPage).length === 0 && (
          <p style={{ color: 'var(--muted)' }}>No data yet.</p>
        )}
      </div>

      <div className="card">
        <h2>Recent Clicks</h2>
        {clicks.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ textAlign: 'left', padding: '8px 4px' }}>Time</th>
                <th style={{ textAlign: 'left', padding: '8px 4px' }}>Page</th>
                <th style={{ textAlign: 'left', padding: '8px 4px' }}>Link Text</th>
                <th style={{ textAlign: 'left', padding: '8px 4px' }}>URL</th>
              </tr>
            </thead>
            <tbody>
              {clicks.slice(-20).reverse().map((c, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 4px', whiteSpace: 'nowrap' }}>{new Date(c.ts).toLocaleString()}</td>
                  <td style={{ padding: '8px 4px' }}>{c.page}</td>
                  <td style={{ padding: '8px 4px' }}>{c.text}</td>
                  <td style={{ padding: '8px 4px', maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.url}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ color: 'var(--muted)' }}>No clicks recorded yet.</p>
        )}
      </div>

      <div className="card">
        <h2>How This Works</h2>
        <p>
          Every outbound link click on ibm-awareness.org is recorded in the browser's local storage.
          This data is stored locally on each visitor's device — it is NOT sent to any server.
          To see the data, visit this page on the same device/browser where clicks occurred.
        </p>
        <p style={{ marginTop: 12 }}>
          For production use, consider adding Google Analytics (GA4) for server-side tracking
          that works across devices and sessions. GA4 is free and provides much more detailed
          traffic and conversion data.
        </p>
      </div>
    </>
  )
}
