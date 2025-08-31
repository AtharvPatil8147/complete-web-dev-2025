const express = require('express');


const app = express();
const port = 3000;
const users = require('./routes/users')

const connectDB= require('./db');

app.use(express.json());
// connect to db
connectDB();
app.use('/api',users);


app.get("/",(req,res)=>{
    console.log("I am inside home page route handler");
    res.send("Hello Wolrd");
})

app.listen(port,()=>{
    console.log(`App listening on port ${port}`)
})