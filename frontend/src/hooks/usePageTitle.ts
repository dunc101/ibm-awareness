import { useEffect } from 'react'

export function usePageTitle(title: string, description?: string, ogImage?: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} — IBM Awareness` : 'IBM Awareness — Inclusion Body Myositis Information'
    document.title = fullTitle

    // Update og:title
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement
    if (ogTitle) ogTitle.content = fullTitle

    // Update twitter:title
    const twTitle = document.querySelector('meta[name="twitter:title"]') as HTMLMetaElement
    if (twTitle) twTitle.content = fullTitle

    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement
    if (canonical) canonical.href = window.location.href

    // Update og:url
    const ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement
    if (ogUrl) ogUrl.content = window.location.href

    // Update og:image
    if (ogImage) {
      const ogImg = document.querySelector('meta[property="og:image"]') as HTMLMetaElement
      if (ogImg) ogImg.content = ogImage
      const twImg = document.querySelector('meta[name="twitter:image"]') as HTMLMetaElement
      if (twImg) twImg.content = ogImage
    }

    if (description) {
      let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
      const ogMeta = document.querySelector('meta[property="og:description"]') as HTMLMetaElement
      if (ogMeta) ogMeta.content = description
      const twMeta = document.querySelector('meta[name="twitter:description"]') as HTMLMetaElement
      if (twMeta) twMeta.content = description
    }
  }, [title, description, ogImage])
}
