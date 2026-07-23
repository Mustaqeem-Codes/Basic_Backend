require('dotenv').config()

const express = require('express')

const app = express()

app.get('/', (req, res)=>{
    res.send("Hello world")
})

app.get('/twitter', (req, res)=>{
    res.send("Hello Mustaqeem")
})

app.listen(process.env.PORT, ()=>{
    console.log("App is listening in port ", process.env.PORT)
})
