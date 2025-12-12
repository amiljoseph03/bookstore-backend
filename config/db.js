const mongoose = require('mongoose')
mongoose.connect(process.env.DBconnectionString).then(res=>{
    console.log("mongodb connected")
})
.catch(err=>{
    console.log("error"+err)
})