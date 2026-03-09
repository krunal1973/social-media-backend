import Comment from "../models/comment.model.js";
import Post from "../models/post.model.js";
import ApiError from "../utils/ApiError.js";

export const createCommentService = async (data) => {

  const postExists = await Post.findById(data.post);

  if (!postExists) {
    throw new ApiError(404, "Post not found");
  }

  const comment = await Comment.create({
    user: data.userId,
    post: data.post,
    content: data.content
  });

  return comment;
};

export const getPostCommentsService = async (postId) => {

  const comments = await Comment.find({ post: postId })
    .populate("user", "username profilePic")
    .sort({ createdAt: -1 });

  return comments;
};

export const deleteCommentService = async (commentId, userId) => {

  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new ApiError(404, "Comment not found");
  }

  if (comment.user.toString() !== userId.toString()) {
    throw new ApiError(403, "Not allowed to delete this comment");
  }

  await comment.deleteOne();

  return true;
};