<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="welcome">
    <h1>Welcome to TapPay</h1>
    <p>Card Consumption System for Events</p>
    <button @click="count++">Count: {{ count }}</button>
  </div>
</template>

<style scoped>
.welcome {
  text-align: center;
  margin: 2rem;
}

h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

button {
  background: #646cff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
}

button:hover {
  background: #535bf2;
}
</style>
