const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const Habit = require("./models/Habit")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/habitsDB")
.then(() => console.log("Mongodb connected"))
.catch((err) => console.log(err))


app.get("/habits", async(req,res) =>{
    const habits = await Habit.find()
    res.json(habits)
})

app.post("/habits", async(req,res) =>{
    const newHabit = new Habit({
        title: req.body.title
    })

    await newHabit.save()

    res.json(newHabit)
})

app.put("/habits/:id", async (req, res) => {
    const habit = await Habit.findById(req.params.id)

    habit.completed = !habit.completed

    await habit.save()

    res.json(habit)
})

app.delete("/habits/:id", async (req, res) => {
    await Habit.findByIdAndDelete(req.params.id)

    res.json({ message: "Habit deleted" })
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})