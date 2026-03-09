import Bookmark from "../models/bookmark.model.js";
import Post from "../models/post.model.js";
import ApiError from "../utils/ApiError.js";

export const createBookmarkService = async (userId, postId) => {

  const postExists = await Post.findById(postId);

  if (!postExists) {
    throw new ApiError(404, "Post not found");
  }

  const bookmark = await Bookmark.create({
    user: userId,
    post: postId
  });

  return bookmark;
};

export const getUserBookmarksService = async (userId) => {

  const bookmarks = await Bookmark.find({ user:userId })
  .populate({
    path:"post",
    populate:{
      path:"user",
      select:"username profilePic"
    }
  })
  .sort({ createdAt:-1 });

  return bookmarks;
};

export const removeBookmarkService = async (userId, postId) => {

  const bookmark = await Bookmark.findOne({
    user:userId,
    post:postId
  });

  if (!bookmark) {
    throw new ApiError(404,"Bookmark not found");
  }

  await bookmark.deleteOne();

  return true;
};