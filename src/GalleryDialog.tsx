import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import type { FeaturedProject } from './data/projects'

type GalleryDialogProps = {
  project: FeaturedProject | null
  onClose: () => void
}

export default function GalleryDialog({ project, onClose }: GalleryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const projectKey = project?.key ?? null
  const [selection, setSelection] = useState<{ key: string | null; index: number }>({
    key: projectKey,
    index: 0,
  })
  const index = selection.key === projectKey ? selection.index : 0
  const images = project?.gallery ?? []
  const image = images[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  useEffect(() => {
    document.documentElement.classList.toggle('gallery-open', Boolean(project))
    return () => document.documentElement.classList.remove('gallery-open')
  }, [project])

  const select = (next: number) => {
    setSelection({ key: projectKey, index: next })
  }

  const step = (delta: number) => {
    if (images.length < 2) return
    setSelection((current) => {
      const currentIndex = current.key === projectKey ? current.index : 0
      return { key: projectKey, index: (currentIndex + delta + images.length) % images.length }
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    }
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="gallery-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {project && image ? (
        <>
          <div className="gallery-dialog__head">
            <h2 id={titleId} className="gallery-dialog__title">
              {project.title}
            </h2>
            <span className="gallery-dialog__count" aria-live="polite">
              {index + 1} / {images.length}
            </span>
            <button
              type="button"
              className="gallery-dialog__close"
              onClick={onClose}
              aria-label="Close gallery"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="gallery-dialog__stage">
            <button
              type="button"
              className="gallery-nav gallery-nav--prev"
              onClick={() => step(-1)}
              aria-label="Previous photo"
            >
              <span aria-hidden="true">←</span>
            </button>
            <img
              key={image.src}
              className="gallery-dialog__image"
              src={image.src}
              alt={image.alt}
              width={1440}
              height={900}
              draggable={false}
            />
            <button
              type="button"
              className="gallery-nav gallery-nav--next"
              onClick={() => step(1)}
              aria-label="Next photo"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="gallery-dialog__foot">
            <p className="gallery-dialog__caption">{image.caption}</p>
            <div className="gallery-dialog__thumbs" role="group" aria-label="Choose a photo">
              {images.map((item, itemIndex) => (
                <button
                  type="button"
                  key={item.src}
                  className={`gallery-thumb${itemIndex === index ? ' gallery-thumb--active' : ''}`}
                  onClick={() => select(itemIndex)}
                  aria-label={`Show photo ${itemIndex + 1}: ${item.caption}`}
                  aria-current={itemIndex === index ? 'true' : undefined}
                >
                  <img src={item.src} alt="" loading="lazy" width={1440} height={900} />
                </button>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </dialog>,
    document.body,
  )
}
