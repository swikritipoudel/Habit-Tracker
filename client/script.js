const API =  "http://localhost:5000/habits"

const habitInput = document.getElementById("habitInput")
const addBtn = document.getElementById("addBtn")
const habitsList = document.getElementById("habitsList")


async function getHabits(){
    const response = await fetch(API)

    const habits = await response.json()

    habitsList.innerHTML = ""

    habits.forEach(habit => {
        const li = document.createElement("li")
        li.innerHTML = `
        <span class="${habit.completed ? "completed" : ""}">
        `

        
    });
}
