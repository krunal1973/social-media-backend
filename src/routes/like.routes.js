import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import validateMiddleware from "../middlewares/validate.middleware.js";

import {
  toggleLikeValidation,
  postIdParamValidation
} from "../validations/like.validation.js";

import {
  toggleLikeController,
  getPostLikesController,
  removeLikeController
} from "../controllers/like.controller.js";

const router = express.Router();


router.post(
  "/",
  authMiddleware,
  toggleLikeValidation,
  validateMiddleware,
  toggleLikeController
);


router.get(
  "/post/:postId",
  authMiddleware,
  postIdParamValidation,
  validateMiddleware,
  getPostLikesController
);


router.delete(
  "/",
  authMiddleware,
  toggleLikeValidation,
  validateMiddleware,
  removeLikeController
);


export default router;