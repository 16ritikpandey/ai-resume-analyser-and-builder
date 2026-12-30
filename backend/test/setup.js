process.env.JWT_SECRET = "test-secret"
process.env.GOOGLE_GENAI_API_KEY = "test"

const { before, after, beforeEach } = require("node:test")
const mongoose = require("mongoose")
const { MongoMemoryServer } = require("mongodb-memory-server")
const app = require("../src/app")

let mongo

before(async () => {
    mongo = await MongoMemoryServer.create()
    await mongoose.connect(mongo.getUri())
})

beforeEach(async () => {
    await mongoose.connection.dropDatabase()
})

after(async () => {
    await mongoose.disconnect()
    await mongo.stop()
})

module.exports = { app }
