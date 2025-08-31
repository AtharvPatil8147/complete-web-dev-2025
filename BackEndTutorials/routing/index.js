const express = require('express');
const app = express();
const port = 3000;

// app.get('/',(req,res) => {
//     res.send('Hello World!')
// })

// app.get('/',(req,res) => {
//     res.sendFile('./dummy.html',
//         {root:__dirname}
//     )
// });

// app.post('/items',(req,res) => {
//     // res.send("Got a POST request")
//     res.json({x:1,y:2,z:3});
// });

// app.put('/items/:id',(req,res) => {
//     res.send("Got a PUT request")
// });

// app.delete('/items/:id',(req,res) => {
//     res.send("Got a DELETE request")
// });

const item = require('./routes/item');
app.use('/api',item);

app.listen(port,() => {
    console.log(`App listening on port ${port}`)
})