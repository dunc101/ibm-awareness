import { Link } from 'react-router-dom'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: item.href ? `https://ibm-awareness.org${item.href}` : undefined,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav style={{ marginBottom: 16, fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
        {items.map((item, i) => (
          <span key={i}>
            {i > 0 && <span style={{ margin: '0 6px' }}>/</span>}
            {item.href ? (
              <Link to={item.href} style={{ color: 'var(--primary)', textDecoration: 'none' }}>{item.label}</Link>
            ) : (
              <span>{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  )
}
