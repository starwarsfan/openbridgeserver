<template>
  <div v-if="occasions.length" class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1" data-testid="occasion-greeting">
    <span v-for="o in occasions" :key="o.id" class="whitespace-nowrap" :data-occasion="o.id">
      <span aria-hidden="true">{{ o.symbol }}</span>
      {{ o.count === undefined ? $t(o.key) : $t(o.key, o.count) }}
    </span>
  </div>
</template>

<script setup>
import { currentOccasions } from '@/utils/occasions'

// Evaluated once per mount, i.e. per page load or login.
const occasions = currentOccasions()
</script>
