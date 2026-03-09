import mongoose from "mongoose";

const storySchema = new mongoose.Schema(
{
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
    index:true
  },

  mediaUrl:{
    type:String,
    required:true,
    trim:true
  },

  mediaType:{
    type:String,
    enum:["image","video"],
    required:true
  },

  expiresAt:{
    type:Date,
    required:true
  }

},
{
  timestamps:true
}
);

storySchema.index({ expiresAt:1 }, { expireAfterSeconds:0 });

const Story = mongoose.model("Story", storySchema);

export default Story;