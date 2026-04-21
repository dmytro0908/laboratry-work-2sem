<script setup>
import { ref, onMounted } from 'vue'

const bikes = ref([])

onMounted(async () => {
  const res = await fetch('/bikes')
  bikes.value = await res.json()
})
</script>

<template>
  <h1>Велосипеди</h1>
  <div v-for="b in bikes" :key="b.name">
    <h2>{{ b.name }}</h2>
    <p>Тип: {{ b.type }}</p>
    <p>Ціна: {{ b.price }}$</p>
  </div>
</template>