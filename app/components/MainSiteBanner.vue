<template>
  <div class="card p-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
    <div>
      <p class="text-xl font-bold mb-2">{{ $t('main_site.title', { series: serieName }) }}</p>
      <p class="opacity-80">{{ $t('main_site.description') }}</p>
    </div>
    <a
      :href="mainSiteUrl"
      class="btn-primary flex-shrink-0"
      data-umami-event="main-site-footer"
    >
      {{ $t('main_site.button') }}
    </a>
  </div>
</template>

<script setup lang="ts">
defineProps<{ serieName: string }>()

const { mainSiteUrl } = useMainSite()
</script>
