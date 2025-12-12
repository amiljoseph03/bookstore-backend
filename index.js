//2. server start chyyunnenu munnee . env aayitt connection establish cheyyan
require ('dotenv').config()

//1. createing express application

const express=require('express')

// 3
const cors = require('cors') 
require("./config/db")

// .. 
const route= require('./router/route')

const bookstoreserver=express()

//4
bookstoreserver.use(cors())
bookstoreserver.use(express.json())
//
bookstoreserver.use(route)

// const PORT = 3000 || process.env.PORT

// bookstoreserver.listen(3000,()=>{
// console.log("bookstore server running on port 3000")


// For in case of live hosting link WE USE
const PORT = 3000 || process.env.PORT

bookstoreserver.get('/',(req,res)=>{
    res.send("welcome")
})
bookstoreserver.listen(PORT,()=>{
    console.log(`bookstore server running on port ${PORT}`)
})