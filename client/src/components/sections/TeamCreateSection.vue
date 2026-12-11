<template>
  <div class="max-w-4xl mx-auto border border-border p-4 rounded-md mt-16">
    <p class="text-2xl uppercase font-condensed">VYTVOŘIT TÝM</p>
    <!-- <button class="text-xl font-semibold font-condensed uppercase cursor-pointer px-5 py-2 border-2 border-border rounded-md hover:bg-accent hover:border-accent transition-colors" @click="removeTeam">Smazat starý tým</button> -->
    <form action="" @click.stop class="uppercase font-condensed flex flex-col gap-1">
      <label for="teamNameInput" class="text-sm">Název týmu</label>
      <input type="text" id="teamNameInput" class="bg-surface border border-border rounded-md max-w-2/3 font-light font-roboto p-1" placeholder="Zde zadejte název týmu" v-model="nameInput">

      <p class="mt-8 text-xl">Vyberte scénář</p>
      <div class="flex justify-evenly">
        <div
        class="w-1/4 bg-surface rounded-lg border p-3 cursor-pointer hover:text-accent transition-all"
        v-for="item in scenarios"
        :key="'scenario-' + item.id"
        :class="selectedScenario === item.id ? 'border-accent translate-y-2' : 'border-border'"
        @click="selectScenario(item.id)"
        >
          <p class="text-center font-semibold">{{ item.name }}</p>
          <p class="text-sm text-text-muted normal-case font-roboto">{{ item.desc }}</p>
          <p class="text-sm text-text normal-case font-roboto mt-2">Rozpočet ${{ item.money }} M · Vůz {{ item.car }} · Štáb {{ item.staff }}</p>
        </div>
      </div>

      <div class="mt-8 flex justify-center gap-4">
        <div class="w-1/3">
          <p class="text-xl">Hlavní barva</p>
          <input type="color" name="sC1" id="sC1" class="h-10 w-full rounded" v-model="color1Input">
        </div>
        <div class="w-1/3">
          <p class="text-xl">Druhá barva</p>
          <input type="color" name="sC2" id="sC2" class="h-10 w-full rounded" v-model="color2Input">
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

const nameInput = ref("")
const color1Input = ref("#e10600")
const color2Input = ref("#ffd400")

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

const selectedScenario = ref(0)

const scenarios = [
  {
    id: 0,
    name: "Technologický gigant",
    desc: "Skvělý rozpočet, skromný štáb, solidní vůz.",
    money: 100,
    car: 68,
    staff: 85
  },
  {
    id: 1,
    name: "Daddy's Money",
    desc: "Obří rozpočet, ale pomalý vůz a slabý štáb.",
    money: 200,
    car: 60,
    staff: 55
  },
  {
    id: 2,
    name: "Návrat Legendy",
    desc: "Rychlý vůz, ideální rozpočet, ale vysoký tlak sponzorů.",
    money: 140,
    car: 78,
    staff: 65
  }
]

const driversForHire = [
  {
      id: 0,
      name: "",
      team: null,
      car: 1,
      pay: 9,
      skill: 95
  }
]

const selectScenario = (id) => {
  selectedScenario.value = id
}

idkTeam()
</script>