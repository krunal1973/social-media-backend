import express from "express";

import * as commentController from "../controllers/comment.controller.js";

import {
  createCommentValidation,
  commentIdValidation
} from "../validations/comment.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  createCommentValidation,
  validate,
  commentController.createComment
);

router.get(
  "/post/:postId",
  auth,
  commentController.getPostComments
);

router.delete(
  "/:id",
  auth,
  commentIdValidation,
  validate,
  commentController.deleteComment
);

export default router;