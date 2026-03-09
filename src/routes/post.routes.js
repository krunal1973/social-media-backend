import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import validateMiddleware from "../middlewares/validate.middleware.js";

import {
  createPostValidation,
  updatePostValidation,
  postIdValidation
} from "../validations/post.validation.js";

import postOwnerMiddleware from "../middlewares/post.middleware.js";

import {
  createPostController,
  getPostController,
  updatePostController,
  deletePostController,
  getUserPostsController
} from "../controllers/post.controller.js";

const router = express.Router();

router.post("/",authMiddleware,createPostValidation,validateMiddleware,createPostController);

router.get("/:postId",authMiddleware,postIdValidation,validateMiddleware,getPostController);

router.patch("/:postId",authMiddleware,postIdValidation,updatePostValidation,validateMiddleware,postOwnerMiddleware,updatePostController);

router.delete("/:postId",authMiddleware,postIdValidation,validateMiddleware,postOwnerMiddleware,deletePostController);

router.get("/user/:userId",authMiddleware,getUserPostsController);

export default router;