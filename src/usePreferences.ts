import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { copy } from './content'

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
  const [motion, setMotion] = useState(() => {
    const saved = readPreference('portfolio-motion')
    return (
      saved === 'on' ||
      (saved !== 'off' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    )
  })
  useLayoutEffect(() => {
    document.documentElement.dataset.animations = motion ? 'on' : 'off'
  }, [motion])
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      if (!['on', 'off'].includes(readPreference('portfolio-motion') ?? ''))
        setMotion(!media.matches)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  const toggleMotion = () => {
    const next = !motion
    savePreference('portfolio-motion', next ? 'on' : 'off')
    setMotion(next)
  }
  const hasExplicitTheme = useRef(
    ['light', 'dark'].includes(readPreference('portfolio-theme') ?? ''),
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'ru'
        ? 'Матвей Макушенко — Frontend-разработчик · React и TypeScript'
        : 'Matsvey Makushenka — Frontend Developer · React & TypeScript'
    const description = copy[lang].intro
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', document.title)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description)
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', lang === 'ru' ? 'ru_RU' : 'en_US')
    document
      .querySelector('meta[property="og:locale:alternate"]')
      ?.setAttribute('content', lang === 'ru' ? 'en_US' : 'ru_RU')
    savePreference('portfolio-language', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0f172a' : '#f1f5f9')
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

  return {
    lang,
    setLang,
    dark: theme === 'dark',
    toggleTheme,
    motion,
    toggleMotion,
  }
}
