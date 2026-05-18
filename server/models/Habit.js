const mongoose = require("mongoose")

const habitSchema = new mongoose.Schema({
    title: String,
    completed: {
        type: Boolean,
        default: false
    }
})

module.exports = mongoose.model("Habit", habitSchema)