const app = require("./src/app")
const connectDB = require("./src/DB/database")
require ('dotenv')
 

connectDB()
app.listen(3000,()=>{
    console.log("server is runing on port 3000 ");
    
})