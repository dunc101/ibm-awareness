import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import TopNav from './TopNav'
import Sidebar from './Sidebar'
import Footer from './Footer'

function trackOutboundClicks() {
  function handleClick(e: MouseEvent) {
    const anchor = (e.target as HTMLElement).closest('a')
    if (!anchor) return
    const href = anchor.href
    if (!href) return
    const isOutbound = href.startsWith('http') && !href.includes(window.location.hostname)
    if (!isOutbound) return

    const entry = {
      url: href,
      text: anchor.textContent?.trim()?.slice(0, 100) || '',
      page: window.location.pathname,
      ts: Date.now(),
    }

    try {
      const clicks = JSON.parse(localStorage.getItem('ibm_outbound_clicks') || '[]')
      clicks.push(entry)
      // Keep last 500 entries
      if (clicks.length > 500) clicks.splice(0, clicks.length - 500)
      localStorage.setItem('ibm_outbound_clicks', JSON.stringify(clicks))
    } catch {}
  }

  document.addEventListener('click', handleClick, { capture: true })
  return () => document.removeEventListener('click', handleClick, { capture: true })
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => trackOutboundClicks(), [])

  return (
    <>
      <TopNav mobileOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      <div className="layout">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  )
}
