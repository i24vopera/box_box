<template>
  <div class="max-w-4xl mx-auto border border-border p-4 rounded-md mt-16">
    <p class="text-2xl uppercase font-condensed">VYTVOŘIT TÝM</p>
    <button class="text-xl font-semibold font-condensed uppercase cursor-pointer px-5 py-2 border-2 border-border rounded-md hover:bg-accent hover:border-accent transition-colors" @click="removeTeam">Smazat starý tým</button>
    <div class="">
      
    </div>
  </div>
</template>

<script setup>
import { useTeam } from '@/composables/useTeam';

const { idkTeam, removeTeam } = useTeam()

idkTeam()
</script>