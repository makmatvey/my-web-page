import { useEffect, useRef, useState } from 'react'

export type Language = 'en' | 'ru'
type Theme = 'light' | 'dark'

function readPreference(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function savePreference(key: string, value: string) {
  // Storage may be unavailable in private or restricted browser contexts.
  try {
    localStorage.setItem(key, value)
  } catch {
    /* Keep the in-memory choice. */
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function initialTheme(): Theme {
  const saved = readPreference('portfolio-theme')
  return saved === 'light' || saved === 'dark' ? saved : systemTheme()
}

export function usePreferences() {
  const [lang, setLang] = useState<Language>(() =>
    readPreference('portfolio-language') === 'ru' ? 'ru' : 'en',
  )
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const hasExplicitTheme = useRef(
    ['light', 'dark'].includes(readPreference('portfolio-theme') ?? ''),
  )

  useEffect(() => {
    document.documentElement.lang = lang
    savePreference('portfolio-language', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#111318' : '#f7f7f5')
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!hasExplicitTheme.current) setTheme(systemTheme())
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    hasExplicitTheme.current = true
    savePreference('portfolio-theme', next)
    setTheme(next)
  }

  return { lang, setLang, dark: theme === 'dark', toggleTheme }
}
