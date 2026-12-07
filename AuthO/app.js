const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const userModel = require('./models/user');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.use(cookieParser());
app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));


app.get("/",(req,res)=>{
    res.render("index")
})

app.post('/create' , async (req,res)=>{
 let {username,email,password,age} = req.body;
   bcrypt.genSalt(10, (err,salt)=>{
    bcrypt.hash(password , salt, async (err,hash)=>{
        
        let usercreated= await userModel.create({
            username,
            email,
            password : hash,
            age
          })    
    let token = jwt.sign({email},"Candy")
    res.cookie("token",token) 
    res.send(usercreated)
       
    })
   })
})

app.get("/login",(req,res)=>{ res.render("login")})

app.post("/login",async (req,res)=>{

    let user = await userModel.findOne({email:req.body.email})
    if(!user) return res.send("user not found")
    
    bcrypt.compare(req.body.password,user.password,(err,result)=>{
        if (result)  res.send("login success")
            else  res.send("login failed")
    })
})

app.get("/logout",(req,res)=>{
    res.cookie("token","")
    res.redirect("/");
})

app.listen(3000)