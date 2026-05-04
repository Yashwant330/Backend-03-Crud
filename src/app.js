//1.create server
//2.configurations

let express = require('express')
const connectDb = require('./config/db')

connectDb()

let app = express()

app.use(express.json())

let users=[]


//Create
app.post('/get-user',(req,res)=>{
   
    users.push(req.body)

    return res.status(201).json({
        message:'User created successfully'
    })
    

})

//Read
app.get('/users',(req,res)=>{
    return res.status(200).json({
        message:'user fetched successfully',
        users,
    })
})

//Update
app.patch('/users/update/:index', (req, res) => {
    let { index } = req.params
    let {age}=req.body

    users[index].age = age

    return res.send('hanjii')
})

//Delete

app.delete('/users/delete/:index',(req,res)=>{
    let {index}=req.params

    delete users[index];
    return res.status(200).json({
        message :"user deleted"
    })
})


module.exports = app;