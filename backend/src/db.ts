import mongoose from 'mongoose'

mongoose.connect('mongodb+srv://admin:admin123@cluster0.skxys.mongodb.net/brainly')


const userSchema= new mongoose.Schema({
    // id:number,
    username:{type: String, unique: true}, //this unique constraint is node level not db level
    password:String
})

const docSchema= new mongoose.Schema({
    type:String, 
    link:String,
    title:String, 
    tags:[{type: mongoose.Types.ObjectId, ref:'Tag'}],
    userId: {type: mongoose.Types.ObjectId, ref: 'User', required:true },
    authorId:{type:mongoose.Types.ObjectId, ref:"User",required:true}
})

const linkSchema= new mongoose.Schema({
    hash:String, 
    userId:{type: mongoose.Types.ObjectId, ref:'User',
        required:true, unique:true}
    

})

export const Links= mongoose.model("Links", linkSchema)
export const User= mongoose.model("User",userSchema)
export const Document= mongoose.model("Document",docSchema)
export const Link= mongoose.model("Link", linkSchema)



