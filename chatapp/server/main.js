const exp = require("express")
const sql = require("mysql2/promise")
const ws = require("ws")

const app = exp()
app.use(exp.json())

ws

app.get("/", (req, res) => {
    res.send("OK")
})

app.listen(30000, () => {
    console.log("running")
})