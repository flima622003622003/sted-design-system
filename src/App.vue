<script setup lang="ts">
import { StedConfig } from '@/components/sted/config'
import { Toaster } from '@/components/ui/sonner'
</script>

<template>
  <StedConfig>
    <RouterView />
  </StedConfig>
  <Toaster position="top-right" close-button />
</template>
