'use client'

import SmartLink from '@/components/smart-link'
import { activeBanner, messageParts } from '@/lib/banner'
import { impactStats } from '@/lib/events'
import { useNow } from '@/lib/use-now'

export default function SeasonalBanner({ builtAt }: { builtAt: number }) {
  const now = useNow(builtAt)
  const banner = activeBanner(now)
  if (!banner) return null

  return (
    <aside className={`seasonal-banner banner-${banner.theme}`} aria-label="Announcement">
      {banner.icon && (
        <span className="banner-icon" aria-hidden="true">
          {banner.icon}
        </span>
      )}
      <span>
        {messageParts(banner.message, impactStats(now).eventsHeld).map(({ text, bold }) =>
          bold ? <strong key={text}>{text}</strong> : text
        )}
      </span>
      {banner.link && (
        <SmartLink href={banner.link.url} className="banner-link">
          {banner.link.label} →
        </SmartLink>
      )}
    </aside>
  )
}
