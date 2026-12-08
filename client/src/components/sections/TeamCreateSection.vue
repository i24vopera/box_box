<template>
  <div class="max-w-4xl mx-auto border border-border p-4 rounded-md mt-16">
    <p class="text-2xl uppercase font-condensed">VYTVOŘIT TÝM</p>
    <!-- <button class="text-xl font-semibold font-condensed uppercase cursor-pointer px-5 py-2 border-2 border-border rounded-md hover:bg-accent hover:border-accent transition-colors" @click="removeTeam">Smazat starý tým</button> -->
    <form action="" @click.stop class="uppercase font-condensed flex flex-col gap-1">
      <label for="teamNameInput" class="text-sm">Název týmu</label>
      <input type="text" id="teamNameInput" class="bg-surface border border-border rounded-md max-w-2/3 font-light font-roboto">

      <p class="mt-8 text-xl">Vyberte scénář</p>
      <div class="flex justify-evenly">
        <div class="w-1/4 bg-surface rounded-lg border border-border p-3 cursor-pointer hover:text-accent transition-colors">
          <p class="text-center font-semibold">Technologický gigant</p>
          <p class="text-sm text-text-muted normal-case font-roboto">Skvělý rozpočet, skromný štáb, solidní vůz.</p>
          <p class="text-sm text-text normal-case font-roboto mt-2">Rozpočet $100 M · Vůz 68 · Štáb 85</p>
        </div>
        <div class="w-1/4 bg-surface rounded-lg border border-border p-3 cursor-pointer hover:text-accent transition-colors">
          <p class="text-center font-semibold">Daddy's Money</p>
          <p class="text-sm text-text-muted normal-case font-roboto">Obří rozpočet, ale pomalý vůz a slabý štáb.</p>
          <p class="text-sm text-text normal-case font-roboto mt-2">Rozpočet $200 M · Vůz 60 · Štáb 55</p>
        </div>
        <div class="w-1/4 bg-surface rounded-lg border border-border p-3 cursor-pointer hover:text-accent transition-colors">
          <p class="text-center font-semibold">Návrat Legendy</p>
          <p class="text-sm text-text-muted normal-case font-roboto">Rychlý vůz, ideální rozpočet, ale vysoký tlak sponzorů.</p>
          <p class="text-sm text-text normal-case font-roboto mt-2">Rozpočet $140 M · Vůz 78 · Štáb 65</p>
        </div>
      </div>

      <div class="mt-8 flex justify-center gap-4">
        <div class="w-1/3">
          <p class="text-xl">Hlavní barva</p>
          <input type="color" name="sC1" id="sC1" value="#e10600" class="h-10 w-full rounded">
        </div>
        <div class="w-1/3">
          <p class="text-xl">Druhá barva</p>
          <input type="color" name="sC2" id="sC2" value="#ffd400" class="h-10 w-full rounded">
        </div>
      </div>

      <p class="mt-8 text-xl">Jezdci (placení z rozpočtu)</p>
      <div class="flex justify-center gap-4">

      </div>
    </form>
  </div>
</template>

<script setup>
import { useTeam } from '@/composables/useTeam';
import { ref } from "vue"

const { idkTeam, removeTeam } = useTeam()

const allDrivers = ref([
  {
    id: 1,
    name: "",
    team: 0,
    car: 0,
    pay: 50,
    skill: 92
  }
])

idkTeam()
</script>