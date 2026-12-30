const { test } = require("node:test")
const assert = require("node:assert/strict")
const request = require("supertest")
const { app } = require("./setup")
const interviewReportModel = require("../src/models/interviewReport.model")

async function registerUser(username) {
    const res = await request(app)
        .post("/api/auth/register")
        .send({ username, email: `${username}@example.com`, password: "secret123" })
    return { id: res.body.user.id, cookie: res.headers["set-cookie"][0].split(";")[0] }
}

test("reports need a login", async () => {
    assert.equal((await request(app).get("/api/interview/")).status, 401)
    assert.equal((await request(app).post("/api/interview/")).status, 401)
})

test("a user can only see their own reports", async () => {
    const owner = await registerUser("owner")
    const stranger = await registerUser("stranger")
    const report = await interviewReportModel.create({
        user: owner.id,
        title: "Backend Engineer",
        jobDescription: "Node.js",
        matchScore: 80
    })
    const url = `/api/interview/report/${report._id}`

    const own = await request(app).get(url).set("Cookie", owner.cookie)
    assert.equal(own.status, 200)
    assert.equal(own.body.interviewReport.title, "Backend Engineer")

    assert.equal((await request(app).get(url).set("Cookie", stranger.cookie)).status, 404)
    const list = await request(app).get("/api/interview/").set("Cookie", stranger.cookie)
    assert.deepEqual(list.body.interviewReports, [])
})

test("a report needs a resume or a self description", async () => {
    const { cookie } = await registerUser("ritik")
    const res = await request(app)
        .post("/api/interview/")
        .set("Cookie", cookie)
        .field("jobDescription", "Node.js")

    assert.equal(res.status, 400)
})

test("a resume over 5 MB is rejected", async () => {
    const { cookie } = await registerUser("ritik")
    const res = await request(app)
        .post("/api/interview/")
        .set("Cookie", cookie)
        .attach("resume", Buffer.alloc(5 * 1024 * 1024 + 1), "resume.pdf")

    assert.equal(res.status, 413)
    assert.equal(res.body.message, "Resume must be 5 MB or smaller.")
})
