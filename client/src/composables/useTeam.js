import { ref, toRaw } from "vue"

const defUpgrade = {
    id: 0,
    name: "Macarena Wing",
    gain: 0.3,
    cost: 20,
    status: "Installed"
}

const defSponsor = {
    id: 0,
    name: "Lochness",
    payUpFront: 90,
    payAtEnd: 50,
    goalBonus: 30,
    goal: [{name: "points_con", amount: 50}]
}

const defDriver1 = {
    id: 0,
    name: "Max Furstappen",
    team: 0,
    car: 1,
    pay: 9,
    skill: 95
}

const defDriver2 = {
    id: 1,
    name: "Charlie Licorice",
    team: 0,
    car: 2,
    pay: 7,
    skill: 91
}

const defTeam = {
    id: 0,
    name: "Výchozí tým",
    budget: 40,
    carLevel: 50,
    staffLevel: 50,
    colors: ["#e10600", "#00dbc9"],
    upgrades: [defUpgrade],
    sponsors: [defSponsor],
    drivers: [defDriver1, defDriver2]
}

const team = ref(JSON.parse(localStorage.getItem("boxbox_team")) || null)

export function useTeam() {
    const idkTeam = () => {
        console.log("Team debug:", team.value)
        if (!team.value) localStorage.setItem("boxbox_team", JSON.stringify(defTeam))
        team.value = JSON.parse(localStorage.getItem("boxbox_team"))
        console.log("Team debug 2:", team.value)
    }

    const removeTeam = () => {
        localStorage.removeItem("boxbox_team")
        alert(JSON.parse(localStorage.getItem("boxbox_team")))
    }

    return {
        idkTeam,
        removeTeam,
        team
    }
}