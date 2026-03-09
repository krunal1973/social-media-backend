import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
        maxlength:200,
    },
    content:{
        type:String,
        required:true,
        maxlength:5000,
        trim:true,
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true,
    },
},{timestamps:true})

const Post = mongoose.model("Post",postSchema);
export default Post;