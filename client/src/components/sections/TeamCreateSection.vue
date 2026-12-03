<template>
  <div class="max-w-4xl mx-auto border border-border p-4 rounded-md mt-16">
    <p class="text-2xl uppercase font-condensed">VYTVOŘIT TÝM</p>
    <div class="">
      
    </div>
  </div>
</template>

<script setup>
import { useTeam } from '@/composables/useTeam';

const { idkTeam } = useTeam()

idkTeam()
</script>