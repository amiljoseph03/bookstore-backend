// const user = require('../models/userModel')


// // logic -register 

// exports = userRegister=async(requestAnimationFrame,res)=>{
//     console.log("inside register function")

//     const {username,email,password}=req.body
//     try{

    

//     const existingUser = await user.findOne({email})
//     if(existingUser){
//         res.status(402).json("user already exists...")
//     }
//     else{
//         const newUser = new user({username,email,password})
//         await newUser.save()
//         res.status(200).json({message:"register success",newUser})
//     }
//     }
//     catch(err){
//         res.status(500).json(err)
//     }
//     // res.send("rqst received")
// }

// export.userLogin=async(req,res)=>{
//     console.log("inside fnctn")

//     const {email,password}=req.bodytry{
//         const existingUser= user.findOne({email})
//         if(existingUser){
//             if(existingUser.password==password){
//                 res.status(200).json({message:"login success",existingUser})
//             }
//             else{
//                 res.status(401).json("password mismatch")
//             }
//         } 
//     }
//     else{
//          res.status(401).json("user not found")
//     }
// }
// catch(err){
//       res.status(500).json(err)
// }