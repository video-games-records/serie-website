/** Home page of the main Video Games Records site, in the visitor's language */
export function useMainSite() {
  const { locale } = useI18n()

  return {
    mainSiteUrl: computed(() => `https://www.videogamesrecords.net/${locale.value}/`)
  }
}
