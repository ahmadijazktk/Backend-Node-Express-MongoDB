const express = require('express');
const path = require('path');
const app = express();
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
const userModel = require("./models/user");
const cookieParser = require('cookie-parser');
app.use(cookieParser())
app.get('/', (req, res) => {
  res.render('index');
  const token = jwt.sign({email : "ahmadijazktk1@gmail.com" } , "secret")
  console.log(token)
  res.cookie("token" , token)
});

app.get('/read',async (req, res) => {
  res.cookie("name" , "Ahmad")
   let users =await userModel.find()
   res.render('read', {users})
   console.log(req.cookies)
   let data = jwt.verify(req.cookies.token, "secret")
   console.log("veriief",data);
});

app.post('/create', async (req,res)=>{
  let {name , email , image } = req.body
  let userCreated = await  userModel.create({
      name,
      email,
      image,
  })
  res.redirect("/"); 
   
  console.log(req.cookie)
})

app.get("/edit/:userid", async (req,res)=>{
  let user = await userModel.findOne({_id: req.params.userid})
  res.render("edit" , {user})
  bcrypt.genSalt(10,function(err,salt){
    bcrypt.hash("Ahmadkpahk",salt,function(err,hash){
      console.log("This is my password which is hashed",hash);
    })
  })
})

app.post("/update/:userid", async (req,res)=>{
  let {name , email , image } = req.body;
  let user = await userModel.findOneAndUpdate({_id: req.params.userid},{name , email , image},{new:true})
  res.redirect("/read");
 
})

app.get("/delete/:id", async (req,res)=>{
  let userDeleted = await userModel.findOneAndDelete({_id : req.params.id})
  res.redirect("/read");
  bcrypt.compare("Ahmadkpahk","$2b$10$sajqAXbdL4TDyNauGHWEZe13ObiYt1JpffdPZcK77pd7vMQln8wny",function(err,result){
    console.log(result)
  })
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});