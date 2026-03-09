import mongoose from "mongoose";

const feedSchema = new mongoose.Schema(
{
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
    index:true
  },

  post:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Post",
    required:true
  }

},
{
  timestamps:true
}
);

feedSchema.index({ user:1, createdAt:-1 });

const Feed = mongoose.model("Feed", feedSchema);

export default Feed;