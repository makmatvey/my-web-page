import { track } from './events'
import './cv.css'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Plus,
  X,
} from 'lucide-react'
import { getDocument, GlobalWorkerOptions, TextLayer } from 'pdfjs-dist'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import type { Language } from './usePreferences'

GlobalWorkerOptions.workerSrc = workerUrl

export default function CvViewer({
  lang,
  url,
  onClose,
}: {
  lang: Language
  url: string
  onClose: () => void
}) {
  const ru = lang === 'ru'
  const dialog = useRef<HTMLDialogElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [width, setWidth] = useState(0)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useLayoutEffect(() => {
    const element = dialog.current!
    const previousFocus = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    )
    observer.observe(scroll.current!)
    return () => {
      observer.disconnect()
      element.close()
      document.body.style.overflow = overflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const task = getDocument({ url })
    let cancelled = false
    task.promise.then(
      (document) => {
        if (!cancelled) setPdf(document)
      },
      (error: unknown) => {
        if (!cancelled) {
          console.error('CV loading failed', error)
          setFailed(true)
          setLoading(false)
        }
      },
    )
    return () => {
      cancelled = true
      void task.destroy()
    }
  }, [url])

  useEffect(() => {
    if (!pdf || !width) return
    let cancelled = false
    let renderTask:
      | ReturnType<Awaited<ReturnType<PDFDocumentProxy['getPage']>>['render']>
      | undefined
    let textLayer: TextLayer | undefined
    setLoading(true)
    setFailed(false)
    const render = async () => {
      const page = await pdf.getPage(pageNumber)
      if (cancelled) return
      const natural = page.getViewport({ scale: 1 })
      const scale = Math.min((width - 32) / natural.width, 1.4) * zoom
      const viewport = page.getViewport({ scale })
      const outputScale = window.devicePixelRatio || 1
      const target = canvas.current!
      target.width = Math.ceil(viewport.width * outputScale)
      target.height = Math.ceil(viewport.height * outputScale)
      target.style.width = `${viewport.width}px`
      target.style.height = `${viewport.height}px`
      const container = text.current!
      container.replaceChildren()
      container.style.setProperty('--scale-factor', `${scale}`)
      container.style.setProperty(
        '--total-scale-factor',
        `${scale * page.userUnit}`,
      )
      renderTask = page.render({
        canvas: target,
        viewport,
        transform: [outputScale, 0, 0, outputScale, 0, 0],
      })
      const content = await page.getTextContent()
      if (cancelled) return
      textLayer = new TextLayer({
        textContentSource: content,
        container,
        viewport,
      })
      await Promise.all([renderTask.promise, textLayer.render()])
      if (!cancelled) setLoading(false)
    }
    void render().catch((error: unknown) => {
      if (!cancelled) {
        console.error('CV rendering failed', error)
        setFailed(true)
        setLoading(false)
      }
    })
    return () => {
      cancelled = true
      renderTask?.cancel()
      textLayer?.cancel()
    }
  }, [pdf, pageNumber, zoom, width])

  return (
    <dialog
      className="cv-dialog"
      ref={dialog}
      aria-labelledby="cv-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="cv-window">
        <header className="cv-header">
          <div>
            <h2 id="cv-title">
              {ru ? 'Резюме' : 'Curriculum vitae'}
              <span>.</span>
            </h2>
            <p>{ru ? 'Матвей Макушенко' : 'Matsvey Makushenka'}</p>
          </div>
          <div className="cv-actions">
            <a
              className="cv-download"
              href={url}
              download={url.split('/').pop()}
              onClick={() => track('cv_download')}
            >
              <Download size={17} /> {ru ? 'Скачать PDF' : 'Download PDF'}
            </a>
            <button
              autoFocus
              className="icon-control"
              onClick={onClose}
              aria-label={ru ? 'Закрыть резюме' : 'Close CV'}
            >
              <X size={20} />
            </button>
          </div>
        </header>
        <div
          className="cv-toolbar"
          role="group"
          aria-label={ru ? 'Просмотр резюме' : 'CV viewer controls'}
        >
          <div className="cv-pagination">
            <button
              className="icon-control"
              disabled={!pdf || pageNumber <= 1}
              onClick={() => setPageNumber(pageNumber - 1)}
              aria-label={ru ? 'Предыдущая страница' : 'Previous page'}
            >
              <ChevronLeft size={18} />
            </button>
            <span>
              {ru ? 'Страница' : 'Page'} {pageNumber} / {pdf?.numPages ?? '—'}
            </span>
            <button
              className="icon-control"
              disabled={!pdf || pageNumber >= pdf.numPages}
              onClick={() => setPageNumber(pageNumber + 1)}
              aria-label={ru ? 'Следующая страница' : 'Next page'}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="cv-zoom">
            <button
              className="icon-control"
              disabled={zoom <= 0.75}
              onClick={() => setZoom(Math.max(0.75, zoom - 0.25))}
              aria-label={ru ? 'Уменьшить' : 'Zoom out'}
            >
              <Minus size={17} />
            </button>
            <button
              className="cv-fit"
              onClick={() => setZoom(1)}
              aria-label={ru ? 'По ширине окна' : 'Fit to width'}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              className="icon-control"
              disabled={zoom >= 2}
              onClick={() => setZoom(Math.min(2, zoom + 0.25))}
              aria-label={ru ? 'Увеличить' : 'Zoom in'}
            >
              <Plus size={17} />
            </button>
          </div>
        </div>
        <div
          className="cv-viewport"
          ref={scroll}
          tabIndex={0}
          aria-label={ru ? 'Содержимое резюме' : 'CV content'}
          aria-busy={loading}
        >
          {loading && !failed && (
            <p className="cv-message" role="status">
              {ru ? 'Загрузка резюме…' : 'Loading CV…'}
            </p>
          )}
          {failed && (
            <p className="cv-message" role="alert">
              {ru
                ? 'Не удалось показать резюме. Скачайте PDF по кнопке выше.'
                : 'Could not display the CV. Download the PDF using the button above.'}
            </p>
          )}
          <div
            className="cv-paper"
            style={{ visibility: loading || failed ? 'hidden' : 'visible' }}
          >
            <canvas ref={canvas} aria-hidden="true" />
            <div ref={text} className="textLayer" />
          </div>
        </div>
      </div>
    </dialog>
  )
}
