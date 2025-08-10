<template>
  <div class="grid" :style="{ gridTemplateColumns: 'repeat(4, 1fr)' }">
    <!-- Row: parentheses & clear -->
    <button class="btn btn-outline" @click="tap('(')">(</button>
    <button class="btn btn-outline" @click="tap(')')">)</button>
    <button class="btn btn-outline" @click="tap('%')">%</button>
    <button class="btn btn-danger" @click="tap('CLR')">CLR</button>

    <!-- Row: 10 / 100 / 1000 / backspace -->
    <button class="btn" @click="tap('10')">10</button>
    <button class="btn" @click="tap('100')">100</button>
    <button class="btn" @click="tap('1000')">1000</button>
    <button class="btn btn-outline" @click="tap('BK')">⌫</button>

    <!-- Row: 7 8 9 / ÷ -->
    <button v-for="n in [7,8,9]" :key="'n'+n" class="btn" @click="tap(String(n))">{{ n }}</button>
    <button class="btn btn-outline" @click="tap('÷')">÷</button>

    <!-- Row: 4 5 6 / × -->
    <button v-for="n in [4,5,6]" :key="'n'+n" class="btn" @click="tap(String(n))">{{ n }}</button>
    <button class="btn btn-outline" @click="tap('×')">×</button>

    <!-- Row: 1 2 3 / - -->
    <button v-for="n in [1,2,3]" :key="'n'+n" class="btn" @click="tap(String(n))">{{ n }}</button>
    <button class="btn btn-outline" @click="tap('-')">−</button>

    <!-- Row: 0 . + = -->
    <button class="btn" @click="tap('0')">0</button>
    <button class="btn" @click="tap('.')">.</button>
    <button class="btn btn-outline" @click="tap('+')">+</button>
    <button class="btn btn-accent" @click="emit('equals')">=</button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'input', token: string): void; (e: 'equals'): void }>()
function tap(t: string) { emit('input', t) }
</script>
