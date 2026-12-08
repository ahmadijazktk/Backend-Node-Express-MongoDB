const express = require('express');
const app = express();
const userModel = require('./models/user');
const userpostModel = require('./models/post');

app.get("/", (req,res)=>{
    res.send("we arw doing good")
})

app.get("/create", async (req,res)=>{
    let usercreated = await userModel.create({
        name: "ahmad",
        email : "ahmadijazktk1@gmail.com",
        age:"23",
    })
    res.send(usercreated);
})

app.get("/post/create", async(req,res)=>{

   let post = await userpostModel.create({
        postdata:"Hellow this is my first post",
        user:"6b1807ea4e8c8bee8f6d0634",
    })
    
    let user = await userModel.findOne({_id: "6b1807ea4e8c8bee8f6d0634"})
    user.post.push(post._id);
    await user.save();
    res.send({post,user});
})



app.listen(3000)