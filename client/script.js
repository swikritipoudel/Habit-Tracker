const API =  "http://localhost:5000/habits"

const habitInput = document.getElementById("habitInput")
const addBtn = document.getElementById("addBtn")
const habitsList = document.getElementById("habitsList")


//GET HABITS
async function getHabits(){
    const response = await fetch(API)

    const habits = await response.json()

    console.log(habits)

    habitsList.innerHTML = ""

    habits.forEach(habit => {
        const li = document.createElement("li")

        li.innerHTML = `
        <span class="${habit.completed ? "completed" : ""}">
        ${habit.title}
        </span>

        <button onclick="toggleHabit('${habit._id}')">
        Complete
        </button>

        <button onclick="deleteHabit('${habit._id}')">
        Delete
        </button>
        `

        habitsList.appendChild(li)

        
    });
}


//ADD HABIT

addBtn.addEventListener("click", async ()=>{
    const title = habitInput.value

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ title })
    })

    habitInput.value = ""

    getHabits()
})


//TOGGLE

async function toggleHabit(id) {
    await fetch(`${API}/${id}`, {
        method: "PUT"
    })

    getHabits()
}


//DELETE

async function deleteHabit(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    })

    getHabits()
}
 getHabits()