'use client'

import { useEffect, useRef, useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import type { CommunityEvent } from '@/data/events'
import { googleCalendarUrl, icsFile, icsFileName, outlookCalendarUrl } from '@/lib/events'

function download(event: CommunityEvent) {
  const url = URL.createObjectURL(
    new Blob([icsFile(event, Date.now())], { type: 'text/calendar;charset=utf-8' })
  )
  const link = document.createElement('a')
  link.href = url
  link.download = icsFileName(event)
  link.click()
  URL.revokeObjectURL(url)
}

export default function AddToCalendar({ event }: { event: CommunityEvent }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)
  const menuId = `calendar-${event.id}`

  return (
    <div ref={root}>
      <button
        ref={button}
        type="button"
        className="calendar-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Add ${event.title} to calendar`}
        title="Add to calendar"
      >
        <CalendarPlus size={20} aria-hidden="true" />
      </button>

      {open && (
        <div id={menuId} className="calendar-menu">
          <a
            href={googleCalendarUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Google Calendar
          </a>
          <a
            href={outlookCalendarUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Outlook.com
          </a>
          <button
            type="button"
            onClick={() => {
              download(event)
              close()
            }}
          >
            Apple Calendar &amp; others
          </button>
        </div>
      )}
    </div>
  )
}
