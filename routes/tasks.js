const express= require("express")
const jwt = require('jsonwebtoken')
const Task = require('../models/Task')
const auth = require('../middleware/auth')

const router = express.Router();

//Dashboard (Get tasks + stats)
router.get('/dashboard', auth, async (req,res)=>{
    const tasks = await Task.find({user: req.user.id}).sort({createdAt: -1})
    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.completed).length,
        pending: tasks.filter(t => !t.completed).length
    }

    res.render('dashboard', {tasks, stats})
})

//Create Task
router.post('/tasks', auth, async (req,res)=>{
    const {title, description} =req.body;
    const task = new Task({title,description, user: req.user.id})
    await task.save()
    res.redirect('/dashboard')
})

//Update Task
router.post('/tasks/:id/toggle', auth, async (req,res)=>{
    const task = await Task.findOne({_id: req.params.id, user: req.user.id});
    if(!task) return res.status(404).send('Task not found');
    task.completed != task.completed;
    await task.save()
    res.redirect('/dashboard')
})

//Delete task

router.post('/tasks/:id/delete', auth, async (req,res)=>{
    await Task.deleteOne({_id: req.params.id, user:req.user.id})
    res.redirect('/dashboard')
})

module.exports = {router, auth}

