<template>
  <div class="min-h-screen">
    <NuxtRouteAnnouncer />
    
    <!-- Header/Navbar -->
    <header class="navbar text-white mb-8 relative overflow-hidden h-[192px] md:h-[240px] lg:h-[288px]">
      <!-- Banner Background -->
      <div 
        v-if="currentSerie?.subdomain" 
        class="absolute inset-0 bg-no-repeat opacity-40"
        :style="{ 
          backgroundImage: `url(/banners/${currentSerie.subdomain}.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }"
      />
      
      <!-- Dark overlay for better text readability -->
      <div class="absolute inset-0 bg-black bg-opacity-30"/>
      
      <div class="container mx-auto relative z-10 p-6 flex flex-col justify-between h-[192px] md:h-[240px] lg:h-[288px]">
        <!-- Top Navigation -->
        <nav class="flex justify-between items-center">
          <!-- Main site and social links (Left) -->
          <div class="flex items-center space-x-1 sm:space-x-3">
            <a
              :href="mainSiteUrl"
              class="text-sm font-semibold text-white hover:text-gray-300 transition-colors"
              aria-label="Video Games Records"
              data-umami-event="main-site-header"
            >
              <span class="sm:hidden">VGR</span>
              <span class="hidden sm:inline">Video Games Records</span>
            </a>
            <SocialLinks 
              :links="currentSerie?.links" 
              variant="header" 
              :icon-size="18"
            />
          </div>
          
          <!-- User Menu (Right) -->
          <div v-if="isAuthenticated" class="flex items-center space-x-3">
            <LanguageSwitcher />
            <span class="text-sm">{{ user?.username }}</span>
            <div class="hidden sm:flex w-8 h-8 bg-gray-500 rounded-full items-center justify-center">
              <span class="text-xs font-semibold text-white">{{ getUserInitials() }}</span>
            </div>
            <button class="text-sm hover:text-gray-300" @click="handleLogout">
              {{ $t('auth.logout') }}
            </button>
          </div>
          <div v-else class="flex items-center space-x-4">
            <LanguageSwitcher />
            <NuxtLink 
              to="/login" 
              class="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
            >
              <span>→</span>
              <span>{{ $t('auth.login') }}</span>
            </NuxtLink>
          </div>
        </nav>
        
        <!-- Title -->
        <div class="flex-1 flex items-center">
          <NuxtLink to="/" class="hover:text-gray-300 transition-colors">
            <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold drop-shadow-lg">{{ getGameTitle() }} Records</h1>
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Markup shared across all pages, ex: NavBar -->
    <NuxtPage />

    <!-- Footer -->
    <footer class="mt-16 p-6 border-t border-gray-300">
      <div class="container mx-auto">
        <MainSiteBanner :serie-name="getGameTitle()" />
        <p class="mt-6 text-center">&copy; {{ new Date().getFullYear() }} Video Games Records</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useSerieStore } from '~/stores/serieStore'
import type { Serie } from '~/types/serie'

const serieStore = useSerieStore()
const currentSerie = useState<Serie>('currentSerie', () => ({ name: 'Mario Kart', id: 2 }))

const { mainSiteUrl } = useMainSite()

const { locale } = useI18n()
useHead({ htmlAttrs: { lang: locale } })

// Auth
const { user, isAuthenticated, logout } = useAuth()

function getGameTitle() {
  return currentSerie.value?.name || 'Mario Kart'
}

function getUserInitials() {
  if (!user.value?.username) return '?'
  return user.value.username.charAt(0).toUpperCase()
}

async function handleLogout() {
  logout()
  await navigateTo('/')
}

// Détection côté serveur
if (import.meta.server) {
  const host = useRequestHeaders()['host'] || ''
  const { getSerieFromHostname } = await import('~~/config/series')
  const detectedSerie = getSerieFromHostname(host)
  
  if (detectedSerie) {
    currentSerie.value = detectedSerie
    console.log(`🎮 Serie detected (SSR): ${detectedSerie.name} (ID: ${detectedSerie.id})`)
  }
}

// Hydratation côté client et chargement du CSS
onMounted(async () => {
  console.log('🔧 Theme detection starting')
  console.log('🌐 Host:', window.location.hostname)
  
  // Si pas encore détectée côté client, la détecter
  if (!currentSerie.value || currentSerie.value.id === 2) { // 2 = fallback Mario Kart
    const { getSerieFromHostname } = await import('~~/config/series')
    const detectedSerie = getSerieFromHostname(window.location.hostname)
    
    if (detectedSerie) {
      currentSerie.value = detectedSerie
      console.log(`🎮 Serie detected (client): ${detectedSerie.name} (ID: ${detectedSerie.id})`)
    }
  }
  
  // Charger les données et le CSS
  if (currentSerie.value) {
    serieStore.fetchAll(currentSerie.value.id)
    
    // Load theme CSS
    try {
      await import(`@assets/styles/${currentSerie.value.theme}.css`)
      console.log(`✅ Theme CSS loaded: ${currentSerie.value.theme}`)
    } catch {
      console.log('❌ Theme CSS failed, using fallback')
      await import('@assets/styles/mario-kart.css')
    }
  }
})
</script>
