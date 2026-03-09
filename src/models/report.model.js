import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
{
  reporter:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  post:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Post"
  },

  comment:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Comment"
  },

  targetUser:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  reason:{
    type:String,
    required:true
  },

  status:{
    type:String,
    enum:["pending","reviewed","resolved"],
    default:"pending"
  }

},
{
  timestamps:true
}
);

const Report = mongoose.model("Report", reportSchema);

export default Report;