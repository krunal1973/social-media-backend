import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema(
{
  uploader:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
    index:true
  },

  url:{
    type:String,
    required:true,
    trim:true
  },

  type:{
    type:String,
    enum:["image","video","document"],
    required:true
  },

  size:{
    type:Number
  },

  post:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Post"
  },

  message:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Message"
  }

},
{
  timestamps:true
}
);

const Attachment = mongoose.model("Attachment", attachmentSchema);

export default Attachment;