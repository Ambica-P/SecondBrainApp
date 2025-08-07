import express from "express";
import jwt from "jsonwebtoken";
import {Document, Link, Links, User} from "./db"
import { JWT_SECRET } from "./config";
import { middleware } from "./middleware";
import { random } from "./utils";

const app=express();
app.use(express.json());

app.post("/api/v1/signup",async (req,res)=>{
    const {username,password}= req.body
    try{
        await User.create({
            username, 
            password
        })
        res.send("User Created")
    }
    catch(e){
        res.status(411).json({
            message:"User Exists"
        })
    }
    res.send("your username is "+ username);
    
    
})

app.post("/api/v1/signin",async (req,res)=>{
    const {username,password}= req.body
    try{
        const existingUser= await User.findOne({
            username,
            password
        })
        if(existingUser){
            const jwt_token=jwt.sign({
                id: existingUser._id},JWT_SECRET)
            res.json(jwt_token)
        } else{
            res.status(403).json({
            message: "Error verifying, check username/password"
        })
        }
    }
    catch(e){
        res.status(500).json({
            messgae:"something went wrong"
        })
    }
    

})

app.post("/api/v1/content", middleware, async (req,res)=>{
    const {link,type}=req.body
    await Document.create({
        link, 
        type, 
        // @ts-ignore
        userId:req.userId,
        tags:[]
        
    })
    res.send("Done")
})

app.get("/api/v1/content",middleware, async(req,res)=>{
    // @ts-ignore
    const userId=req.userId;
    const document= await Document.find({
        userId:userId 
    }).populate("userId","username")
    res.json({
        document
    })
})

app.delete("/api/v1/content",middleware, async (req,res)=>{
    const documentId= req.body.documentId


    await Document.deleteMany({
        documentId, 
        // @ts-ignore
        userId:req.userId
    })
})

app.post("/api/v1/share", middleware, async(req,res)=>{
    const share= req.body.share
    if(share){

        const existingLink=await Links.findOne({
            // @ts-ignore
            userId:req.userId
        })

        if(existingLink){
            res.json({
                message:existingLink.hash
            })
            return;
        }

        const hash=random(10);
        await Links.create({
            // @ts-ignore
            userId: req.userId,
            hash:hash 
        })
        res.json({
            message:"/share/"+hash
        })
        

    }else{
        await Links.deleteOne({
            // @ts-ignore
            userId:req.userId

        })      
        res.json({
            message:"removed link"
        })
    }


    
})

app.get("/api/v1/brain/:shareLink",async (req,res)=>{
    // @ts-ignore
    const hash= req.params.shareLink;
    const link=await Links.findOne({
        hash
    })
    console.log(link)
    if(!link){
        res.status(411).json({
            "message":"incorrect info"
        })
        return;
    }

    const documents= await Document.findOne({
        userId:link.userId
    } )

    const user= await User.findOne({
        _id:link.userId
    })

    if(!user){
        res.status(411).json({
            "message":"user doesnt exist"
        })
        return;
    }

    res.json({
        username:user.username,
        documents:documents
    })
})



app.listen(3000)


// algolia-> elastic search 
