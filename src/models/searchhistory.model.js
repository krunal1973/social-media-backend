import mongoose from "mongoose";

const searchSchema = new mongoose.Schema(
{
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
    index:true
  },

  query:{
    type:String,
    required:true,
    trim:true
  }

},
{
  timestamps:true
}
);

const SearchHistory = mongoose.model("SearchHistory", searchSchema);

export default SearchHistory;