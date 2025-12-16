<script setup>
import { onMounted, ref } from "vue";

const message = ref("");

onMounted(async () => {
  const res = await fetch("http://localhost:3000/");
  const data = await res.json();
  message.value = data.message;
});
</script>

<template>
  <h1>Vue + Node + MySQL + Docker</h1>
  <p>{{ message }}</p>
</template>

<style scoped>

</style>
