<template>
  <div v-if="occasions.length" class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1" data-testid="occasion-greeting">
    <a
      v-for="o in occasions"
      :key="o.id"
      :href="o.href ?? $t(o.linkKey)"
      target="_blank"
      rel="noopener noreferrer"
      class="whitespace-nowrap rounded hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      :data-occasion="o.id"
    >
      <span aria-hidden="true">{{ o.symbol }}</span>
      {{ o.count === undefined ? $t(o.key) : $t(o.key, o.count) }}
    </a>
  </div>
</template>

<script setup>
import { currentOccasions } from '@/utils/occasions'

// Evaluated once per mount, i.e. per page load or login. Each greeting links to
// an explanation: a Wikipedia article in the user's language, or for the birthday
// the project's page. Links open in a new tab so the admin session stays put.
const occasions = currentOccasions()
</script>
