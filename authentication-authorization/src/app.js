const express  = require("express")
const authRoutes = require("./routes/auth.route")
const app = express()
   app.use(express.json());
app.use("/auth",authRoutes) // auth releated route

module.exports = app
echo "# Backend-Recap" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/AyushPandey021/Backend-Recap.git
git push -u origin main