import { useEffect } from 'react'

/**
 * Tracks outbound link clicks via the Page Visibility / Beacon API.
 * Logs to Netlify's built-in analytics endpoint (no extra service needed).
 * In production, replace the console.log with a real analytics call.
 */
export function useOutboundClicks() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement).closest('a')
      if (!anchor) return

      const href = anchor.href
      if (!href) return

      // Only track outbound links (not internal navigation)
      const isOutbound = href.startsWith('http') && !href.includes(window.location.hostname)
      if (!isOutbound) return

      const data = {
        url: href,
        text: anchor.textContent?.trim()?.slice(0, 100) || '',
        page: window.location.pathname,
        timestamp: new Date().toISOString(),
      }

      // Log to console for now — can be swapped for a beacon endpoint later
      console.log('[outbound-click]', JSON.stringify(data))

      // Send to Netlify function or external analytics if configured
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/track', JSON.stringify(data))
      }
    }

    document.addEventListener('click', handleClick, { capture: true })
    return () => document.removeEventListener('click', handleClick, { capture: true })
  }, [])
}
