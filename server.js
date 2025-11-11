require('dotenv/config')
const express = require('express')
const mongoose = require('mongoose')
const authRoutes = require('./routes/auth')
const cookieParser = require('cookie-parser')
const tasks = require("./routes/tasks")


const app = express()
let count = 0
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));
app.set('view engine', 'ejs');

//Connect to mongo db
mongoose.connect(process.env.MONGODB_URL)
    .then(()=> {
        console.log('Connected to database')
        count += 1
        console.log(`TIMES: ${count}`)
    })
    .catch(err=> console.error('DB ERROR: '+ err))


//Routes
app.use(authRoutes)
app.use(tasks.router)



//Public Route
app.get('/register', (req,res)=> res.render('register'))
app.get('/login', (req, res) => res.render('login'));

app.get('/dashboard', (req, res) => res.redirect('/dashboard'));  // Already in tasks.js

app.get('/', (req, res) => res.redirect('login'));

const port = process.env.PORT || 3000

app.listen(port, ()=>{
    console.log(`Sever running on port ${port}`)
})