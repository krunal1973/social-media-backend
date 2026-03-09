import Like from "../models/like.model.js";
import Post from "../models/post.model.js";
import ApiError from "../utils/ApiError.js";

export const toggleLikeService = async (userId, postId) => {

  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found");
  }

  const existingLike = await Like.findOne({ user: userId, post: postId });

  if (existingLike) {

    await existingLike.deleteOne();

    return { liked: false };

  }

  const like = await Like.create({
    user: userId,
    post: postId
  });

  return { liked: true, like };

};


export const getPostLikesService = async (postId) => {

  const likes = await Like.find({ post: postId })
    .populate("user", "name email");

  return likes;

};


export const removeLikeService = async (userId, postId) => {

  const like = await Like.findOneAndDelete({
    user: userId,
    post: postId
  });

  if (!like) {
    throw new ApiError(404, "Like not found");
  }

  return like;

};