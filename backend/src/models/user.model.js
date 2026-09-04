const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Username already taken"],
        required: true
    },
    email: {
        type: String,
        unique: [true, "Email already registered"],
        required: true
    },
    password: {
        type: String,
        required: true
    }
})

const UserModel = mongoose.model("user", userSchema)

module.exports = UserModel