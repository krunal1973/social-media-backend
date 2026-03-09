import mongoose from "mongoose";

const viewSchema = new mongoose.Schema(
{
  viewer:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  story:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Story"
  },

  post:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Post"
  }

},
{
  timestamps:true
}
);

const View = mongoose.model("View", viewSchema);

export default View;