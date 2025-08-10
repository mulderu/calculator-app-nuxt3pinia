<template>
  <div class="card" style="padding:16px 20px;">
    <div class="small" style="min-height:18px; opacity:.9">{{ subtitle }}</div>
    <div class="k-number" style="font-size: 40px; line-height:1.2; word-break: break-all; min-height: 48px;">
      {{ expression || '0' }}
    </div>
    <div v-if="error" class="small" style="color: var(--danger); margin-top:6px;">{{ error }}</div>
    <hr class="sep"/>
    <div class="k-number" style="font-size: 28px; min-height: 36px; color: var(--accent-2)">
      {{ result || ' ' }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ expression: string; result: string; error?: string; subtitle?: string }>()
</script>
