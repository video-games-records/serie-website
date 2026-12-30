/** Links to the main Video Games Records site, in the visitor's language */
export function useMainSite() {
  const { locale } = useI18n()

  const mainSiteUrl = computed(() => `https://www.videogamesrecords.net/${locale.value}/`)

  return {
    mainSiteUrl,
    registerUrl: computed(() => `${mainSiteUrl.value}register`)
  }
}
