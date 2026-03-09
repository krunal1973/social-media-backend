import {
  createPostService,
  getPostService,
  updatePostService,
  deletePostService,
  getUserPostsService
} from "../services/post.service.js";

import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createPostController = asyncHandler(async (req, res, next) => {
  try {

    const data = {
      ...req.body,
      author: req.user._id
    };

    const post = await createPostService(data);

    res.status(201).json(
      new ApiResponse(201, post, "Post created successfully")
    );

  } catch (error) {
    next(error);
  }
});

// get perticular post 
export const getPostController = asyncHandler(async (req, res, next) => {
  try {

    const { postId } = req.params;

    const post = await getPostService(postId);

    res.status(200).json(
      new ApiResponse(200, post, "Post fetched successfully")
    );

  } catch (error) {
    next(error);
  }
});

export const updatePostController = asyncHandler(async (req, res, next) => {
  try {

    const { postId } = req.params;

    const post = await updatePostService(postId, req.body);

    res.status(200).json(
      new ApiResponse(200, post, "Post updated successfully")
    );

  } catch (error) {
    next(error);
  }
});

export const deletePostController = asyncHandler(async (req, res, next) => {
  try {

    const { postId } = req.params;

    await deletePostService(postId);

    res.status(200).json(
      new ApiResponse(200, null, "Post deleted successfully")
    );

  } catch (error) {
    next(error);
  }
});

// get all post created by usre 
export const getUserPostsController = asyncHandler(async (req, res, next) => {
  try {

    const { userId } = req.params;

    const posts = await getUserPostsService(userId);

    res.status(200).json(
      new ApiResponse(200, posts, "User posts fetched successfully")
    );

  } catch (error) {
    next(error);
  }
});