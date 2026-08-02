export type SiteLocale = 'it' | 'en'

export const useSiteLocale = () => {
  const locale = useState<SiteLocale>('site-locale', () => 'it')

  const setLocale = (next: SiteLocale) => {
    locale.value = next
  }

  return {
    locale,
    setLocale
  }
}
