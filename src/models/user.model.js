import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const SALT_ROUNDS = 10;

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        maxlength:50
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        maxlength:100,
        match:[/^\S+@\S+\.\S+$/, "Please use valid email"],
    },
    password:{
        type:String,
        required:true,
        minlength: 6,
        maxlength: 128,
        select:false
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    },
    isActive:{
        type:Boolean,
        default:true,
    }
},{timestamps:true});

//hash password

userSchema.pre("save",async function(next) {
    if(!this.isModified("password"))return next();
    this.password = await bcrypt.hash(this.password,SALT_ROUNDS);
    next();
});

//compare password
userSchema.methods.comparePassword = async function(enteredPassword){
    return bcrypt.compare(enteredPassword,this.password);
};



const User = mongoose.model("User",userSchema);
export default User;