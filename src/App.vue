<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <header class="fixed top-0 left-0 w-full bg-gray-950 shadow z-50 flex items-center justify-start px-6 h-16 text-xl">
    <RouterLink to="/">
      <img alt="Vue logo" class="h-14 w-14 mr-16" src="./assets/logo.svg"/>
    </RouterLink>
    <nav class="flex gap-5">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/team">Team</RouterLink>
    </nav>
  </header>

  <main class="position-relative top-16 p-6 pt-20">
    <RouterView />
  </main>
</template>
