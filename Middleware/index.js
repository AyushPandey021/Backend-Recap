const express  = require("express")
const app = express()
 app.use(express.json())
 const logger  = (req,res,next)=>{
    console.log(`Request Method : ${req.method},url:${req.url}`);
    next()
    
}
 app.get("/op",(req,res)=>{
// const name = req.query.name  // work on get data
const {name, password} = req.body  // work on  post  data
// middile ware  

res.send(`hello sir my name is ${name} and my password is ${password}`)
 })
  app.get("/pera/:id",(req,res)=>{
    const id = req.params.id
    res.send(`my am ayush my id is ${id}`)
  })

  app.get("/user",(req,res)=>{
    const user=[
        {id : 1 , name: "Apdev", job: "Full stack development"},
        {id : 2 , name: "Ritik", job: "Data Analyst"},
        {id : 3 , name: "Kittu ", job: "Data Engineer"},
        {id : 4 , name: "Navneet", job: "Data Scienctist"},
   

    ]


    res.json(user)
  })
  let mid = (req,res,next)=>{
    console.log(" i am middleware i am work on middle"
    );
    next()
    
  }
  app.use(mid)
//   app.use(logger)
  app.get("/ayush",(req,res)=>{
    res.send("Babu is Back")
  })
app.listen(3000,()=>{
    console.log("Run....");
    
})