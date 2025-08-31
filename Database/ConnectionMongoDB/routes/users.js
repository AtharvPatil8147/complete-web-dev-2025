const express = require('express');
const router = express.Router();

const User = require('../models/userModel')

//routes

//CRUD operations

//View/Read
router.get('/users', async(req,res) => {
    try{
        const users = await User.find();
        res.status(200).json(users);
    }
    catch(e) {
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})

// Create
router.post("/users", async(req,res) => {
    console.log("Inside POST request");
    try{
        const {name,age,weight} = req.body;
        const newUser = new User({name,age,weight});
        await newUser.save(newUser);
        res.status(200).json({
            success:true,
            user: newUser
        })
    }
    catch(e) {
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})


//Update
router.put("/users/:id", async (req,res) => {
    const {id} = req.params;
    const {name,age,weight} = req.body;

    try {
        const updatedUser = await User.findByIdAndUpdate(id,{name,age,weight});
        if(!updatedUser) {
            req.status(500).json({
                success:false,
                message: "User not found"
            })
        }
        else {
            res.status(200).json({
                success:true,
                user:updatedUser
            })
        }

    }
    catch(e) {
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})


//delete
router.delete('/users/:id', async(req,res) => {
    const {id} = req.params;

    try {
        const deletedUser = await User.findByIdAndDelete(id);

        if(!deletedUser) {
            req.status(500).json({
                success:false,
                message: "User not found"
            })
        }
        else {
            res.status(200).json({
                success:true,
                user:deletedUser
            })
        }
    }
    catch(e) {
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})



module.exports = router;
