/** Dates and numbers in the visitor's language. Call it from a component setup. */
export function useFormatting() {
  const { locale } = useI18n()

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString(locale.value, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  function formatDateTime(dateString: string) {
    return new Date(dateString).toLocaleDateString(locale.value, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  function formatNumber(num: number) {
    return num.toLocaleString(locale.value)
  }

  return {
    formatDate,
    formatDateTime,
    formatNumber
  }
}
