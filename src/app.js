require("dotenv").config()

const express = require("express")
const app=express()


app.get('/user',(req,res)=>{
    res.send("Sanjana Gupta")
})



app.get('/login-user',(req,res)=>{
    res.send("suraj usert login")
})


app.listen(process.env.PORT,()=>{
    console.log("server running", process.env.PORT)
})