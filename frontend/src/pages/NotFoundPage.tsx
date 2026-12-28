import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Page Not Found', 'This page does not exist. Use the links to find IBM information for patients and caregivers.')

  // A missing page should not be indexed and has no canonical URL.
  useEffect(() => {
    document.querySelector('link[rel="canonical"]')?.remove()
    const robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null
    const prev = robots?.content
    if (robots) robots.content = 'noindex, follow'
    return () => {
      if (robots && prev) robots.content = prev
    }
  }, [])

  return (
    <>
      <div className="page-header">
        <h1>Page Not Found</h1>
        <p className="subtitle">We could not find that page. The link may be old or mistyped.</p>
      </div>

      <div className="card">
        <h2>Try one of these</h2>
        <ul>
          <li><Link to="/">Home</Link> - overview and common questions</li>
          <li><Link to="/just-diagnosed">Just diagnosed</Link> - where to start</li>
          <li><Link to="/symptoms">Symptoms and causes</Link></li>
          <li><Link to="/treatment">Treatment</Link> and <Link to="/exercises">exercises</Link></li>
          <li><Link to="/advanced">Advanced stage care</Link> - equipment, caregiving, bathroom, travel</li>
          <li><Link to="/home-modifications">Home modifications</Link></li>
          <li><Link to="/resources">Resources</Link> - support groups and specialists</li>
          <li><Link to="/blog">Blog</Link> - latest research and daily living articles</li>
        </ul>
      </div>
    </>
  )
}
