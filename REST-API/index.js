const express =require("express")
const app = express()
const port = 5000
function middlewareName(req, res, next) {
   console.log("kAJRA RE KAJRA RE");
   
   next(); // Pass control to next middleware or route
}
app.use(middlewareName)
app.get("/",(req,res)=>{


    res.send("Jane tu ")
})
app.listen(port,()=>{
    console.log("jay shree ram ");
    
})

