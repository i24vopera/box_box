<script setup>
import { RouterLink } from "vue-router";

import "./assets/main.css"
</script>

<template>
  <header>
    <div class="wrapper bg-surface border-border border-b-2">
      <nav class="flex items-center flex-end gap-4 text-xl font-medium mx-8 p-2 uppercase font-condensed">
        <img src="/wordmark.svg" alt="" class="h-14 w-auto mr-auto">
        <RouterLink to="/" class="hover:text-accent transition-colors after:block after:border after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-bottom-left" active-class="text-accent after:scale-x-100">Home</RouterLink>
        <RouterLink to="/about" class="hover:text-accent transition-colors after:block after:border after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-bottom-left" active-class="text-accent after:scale-x-100">About</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>