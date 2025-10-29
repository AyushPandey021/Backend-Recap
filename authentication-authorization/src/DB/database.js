const mongoose = require("mongoose")
function connetionDB(){

    mongoose.connect("mongodb://127.0.0.1:27017/Cohort-AuthTest")
        .then(()=>{
            console.log("DB connected✅");
            
        }).catch(err=>{
            console.log(err)
            
        })

    


}
module.exports = connetionDB