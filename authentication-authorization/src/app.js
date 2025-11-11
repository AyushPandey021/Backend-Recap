const express  = require("express")
const authRoutes = require("./routes/auth.route")
const app = express()
   app.use(express.json());
app.use("/auth",authRoutes) // auth releated route

module.exports = app

