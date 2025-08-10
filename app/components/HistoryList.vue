<template>
  <div class="card" style="padding:16px;">
    <div style="display:flex; justify-content: space-between; align-items:center; margin-bottom: 6px;">
      <span class="badge">History</span>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-outline small" @click="clearAll" title="Clear history">Clear</button>
      </div>
    </div>

    <ul class="list">
      <li v-for="item in items" :key="item.id" style="padding: 10px 0; display:grid; grid-template-columns: 1fr auto; gap: 12px; align-items:center;">
        <div>
          <div class="small" style="opacity:.9">{{ new Date(item.timestamp).toLocaleString() }}</div>
          <div class="k-number" style="font-size: 16px;">{{ item.expression }}</div>
          <div class="k-number" style="font-size: 18px; color: var(--accent-2)">= {{ item.result }}</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline small" @click="useExpr(item.expression)">Use expr</button>
          <button class="btn btn-outline small" @click="useRes(item.result)">Use result</button>
          <button class="btn btn-outline small" @click="remove(item.id)">Delete</button>
        </div>
      </li>
      <li v-if="!items.length" class="small" style="padding: 8px 0; color: var(--muted);">No history yet.</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useHistoryStore } from '~/stores/history'
import { useCalcStore } from '~/stores/calc'

const history = useHistoryStore()
const calc = useCalcStore()
const { ordered: items } = storeToRefs(history)

onMounted(() => history.load())

function remove(id: string) { history.remove(id) }
function clearAll() { if (confirm('Clear all history?')) history.clear() }
function useExpr(e: string) { calc.useHistoryExpression(e) }
function useRes(r: string) { calc.useHistoryResult(r) }
</script>
