<template>
  <div class="flex items-center space-x-2 text-sm">
    <!-- The current language is hidden on small screens, where the header is short of space -->
    <button
      v-for="item in locales"
      :key="item.code"
      type="button"
      :lang="item.code"
      :aria-label="item.name"
      :aria-pressed="item.code === locale"
      class="uppercase transition-colors hover:text-gray-300"
      :class="item.code === locale ? 'hidden sm:block font-bold underline' : 'opacity-80'"
      @click="setLocale(item.code)"
    >
      {{ item.code }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
</script>
