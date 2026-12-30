const { test } = require("node:test")
const assert = require("node:assert/strict")
const request = require("supertest")
const { app } = require("./setup")
const userModel = require("../src/models/user.model")

const ritik = { username: "ritik", email: "ritik@example.com", password: "secret123" }
const register = (body = ritik) => request(app).post("/api/auth/register").send(body)
const login = (body) => request(app).post("/api/auth/login").send(body)

test("register stores a hash, sets an httpOnly cookie and hides the password", async () => {
    const res = await register()

    assert.equal(res.status, 201)
    assert.equal(res.body.user.password, undefined)
    assert.match(res.headers["set-cookie"][0], /^token=.+HttpOnly/)

    const saved = await userModel.findOne({ email: ritik.email })
    assert.match(saved.password, /^\$2/)
})

test("register rejects missing fields and duplicate users", async () => {
    assert.equal((await register({ email: ritik.email })).status, 400)

    await register()
    assert.equal((await register()).status, 400)
    assert.equal(await userModel.countDocuments(), 1)
})

test("login works with the right password and fails with a wrong one", async () => {
    await register()

    const good = await login({ email: ritik.email, password: ritik.password })
    assert.equal(good.status, 200)
    assert.equal(good.body.user.password, undefined)

    const bad = await login({ email: ritik.email, password: "wrong-password" })
    assert.equal(bad.status, 400)
    assert.equal(bad.headers["set-cookie"], undefined)
})

test("login and register reject query objects", async () => {
    await register()

    const loginRes = await login({ email: { $ne: null }, password: ritik.password })
    assert.equal(loginRes.status, 400)

    const registerRes = await register({ username: { $ne: null }, email: "a@example.com", password: "x" })
    assert.equal(registerRes.status, 400)
    assert.equal(registerRes.body.message, "Please provide all required fields")
})

test("get-me needs a login, and the token stops working after logout", async () => {
    assert.equal((await request(app).get("/api/auth/get-me")).status, 401)

    const { headers } = await register()
    const cookie = headers["set-cookie"][0].split(";")[0]
    const getMe = () => request(app).get("/api/auth/get-me").set("Cookie", cookie)

    const me = await getMe()
    assert.equal(me.status, 200)
    assert.equal(me.body.user.email, ritik.email)

    await request(app).get("/api/auth/logout").set("Cookie", cookie)
    assert.equal((await getMe()).status, 401)
})
