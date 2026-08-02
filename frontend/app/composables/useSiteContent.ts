import { siteContent } from '~/content/siteContent'
import type { SiteLocale } from '~/composables/useSiteLocale'

export const useSiteContent = () => {
  const { locale } = useSiteLocale()

  const t = <T extends Record<SiteLocale, string>>(value: T) => value[locale.value]

  return {
    locale,
    t,
    siteContent
  }
}
