const express = require('express')
const jwt = require('jsonwebtoken')
const User = require ('../models/User')

const router = express.Router()

//Register
router.post('/register', async(req, res)=>{
    try{
        const {username, password} = req.body;
        if(!username || !password) return res.status(400).send("Missing Field")

        const user = new User({username:username})
        await user.setPassword(password)
        await user.save() 
        console.log('User Created')
        res.redirect('/login')

    }catch(e){
        res.status(500).send('Error: '+ e.message)
    }
})


//login
router.post('/login', async (req,res)=>{
    try{
        const {username, password} = req.body
        const user = await User.findOne({username})
        if (!user || !(await user.comparePassword(password))){
            return res.status(401).send("Inavlid Credentials")
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
        console.log({token: token})
        res.cookie('token', token,{httpOnly:true, secure:false, sameSite:'lax'})
        console.log("Logged In")
        res.redirect('/dashboard')
    }catch(e){
        res.status(500).send('Error: '+ e)
    }
})

router.get('/logout', (req,res)=>{
    res.clearCookie('token');
    res.redirect('/login')
})


module.exports = router

