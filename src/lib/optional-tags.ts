import { GTM_ID } from '@/lib/analytics.config'
import { isConfigured } from '@/lib/consent-mode'

/**
 * True when an analytics or advertising tag is set up for this site. While it is
 * false there is nothing to consent to, so no cookie banner is shown.
 */
export function optionalTagsConfigured(): boolean {
  return [
    GTM_ID,
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    process.env.NEXT_PUBLIC_META_PIXEL_ID,
    process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
  ].some(isConfigured)
}
