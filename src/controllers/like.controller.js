import {
  toggleLikeService,
  getPostLikesService,
  removeLikeService
} from "../services/like.service.js";

import ApiResponse from "../utils/ApiResponse.js";

export const toggleLikeController = async (req, res, next) => {
  try {

    const { postId } = req.body;

    const result = await toggleLikeService(req.user._id, postId);

    res.status(200).json(
      new ApiResponse(200, result, "Like status updated")
    );

  } catch (error) {
    next(error);
  }
};


export const getPostLikesController = async (req, res, next) => {
  try {

    const { postId } = req.params;

    const likes = await getPostLikesService(postId);

    res.status(200).json(
      new ApiResponse(200, likes, "Post likes fetched")
    );

  } catch (error) {
    next(error);
  }
};


export const removeLikeController = async (req, res, next) => {
  try {

    const { postId } = req.body;

    const like = await removeLikeService(req.user._id, postId);

    res.status(200).json(
      new ApiResponse(200, like, "Like removed")
    );

  } catch (error) {
    next(error);
  }
};