import * as commentService from "../services/comment.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createComment = async (req, res, next) => {
  try {

    const comment = await commentService.createCommentService({
      userId: req.user._id,
      post: req.body.post,
      content: req.body.content
    });

    return res.status(201).json(
      new ApiResponse(201, comment, "Comment created successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getPostComments = async (req, res, next) => {
  try {

    const comments = await commentService.getPostCommentsService(req.params.postId);

    return res.json(
      new ApiResponse(200, comments, "Comments fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {

    await commentService.deleteCommentService(
      req.params.id,
      req.user._id
    );

    return res.json(
      new ApiResponse(200, null, "Comment deleted successfully")
    );

  } catch (error) {
    next(error);
  }
};