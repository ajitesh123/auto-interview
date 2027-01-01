'use client'

import { useEffect, useState, type ComponentType, type ReactNode } from 'react'

type Provider = ComponentType<{ kbarConfig: { searchDocumentsPath: string }; children: ReactNode }>

/**
 * Site search (Ctrl/Cmd + K). The search code and its post list load only when someone presses the
 * shortcut (1 Jan 2027: before this, every page view downloaded a 2.6 MB index).
 */
export default function LazySearch() {
  const [Search, setSearch] = useState<Provider | null>(null)

  useEffect(() => {
    if (Search) {
      // The first press loaded the code; replay it so the box opens without a second press.
      // Only one modifier: the search library ignores the shortcut when both are held.
      const mac = /Mac|iPhone|iPad/.test(navigator.platform)
      const t = setTimeout(
        () =>
          window.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', ctrlKey: !mac, metaKey: mac })
          ),
        120
      )
      return () => clearTimeout(t)
    }
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key?.toLowerCase() !== 'k') return
      e.preventDefault()
      window.removeEventListener('keydown', onKey)
      import('pliny/search/KBar')
        .then((m) => setSearch(() => m.KBarSearchProvider as unknown as Provider))
        .catch(() => {})
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [Search])

  if (!Search) return null
  return <Search kbarConfig={{ searchDocumentsPath: '/search.json' }}>{null}</Search>
}
