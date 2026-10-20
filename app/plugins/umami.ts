// plugins/umami.ts
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin(async () => {
    const config = useRuntimeConfig()

    // Skip on server
    if (!import.meta.client) return

    const hostname = window.location.hostname
    const subdomain = hostname.split('.')[0]

    const { SERIES_CONFIG } = await import('../../config/series')
    const serie = SERIES_CONFIG[subdomain as keyof typeof SERIES_CONFIG] || SERIES_CONFIG['mario-kart']

    const umamiId = serie?.umamiId

    if (!umamiId) {
        console.warn('Umami not initialized: Missing website ID for this serie')
        return
    }

    const script = document.createElement('script')
    script.defer = true
    script.src = config.public.umamiScriptUrl
    script.setAttribute('data-website-id', umamiId)
    document.head.appendChild(script)

    console.info(`Umami initialized with website ID: ${umamiId}`)
})
