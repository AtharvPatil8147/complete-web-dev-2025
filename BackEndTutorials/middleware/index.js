const express = require('express');
const app = express();
const port = 3000;

// inbuilt middleware
//app.use(express.json());

// middleware - logging, auth, validation

// const loggingMiddleware = function (req,res,next) {
//     console.log("LOGGING IN");
//     next();
// }
// app.use(loggingMiddleware);

// const AuthMiddleware = function (req,res,next) {
//     console.log("Authorising")
//     next();
// }
// app.use(AuthMiddleware);

// const ValidationMiddleware = function (req,res,next) {
//     console.log("Validating");
//     next();
// }
// app.use(ValidationMiddleware);

const route = require('./routes/route')
// mounting routes
app.use('/api',route)

app.get('/',(req,res) => {
    console.log("I am a Route Handler")
    console.log(req.body);
    res.send('Hello World')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})