import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import validateMiddleware from "../middlewares/validate.middleware.js";

import {
  createViewValidation,
  viewIdValidation
} from "../validations/view.validation.js";

import {
  createViewController,
  getPostViewsController,
  getStoryViewsController,
  deleteViewController
} from "../controllers/view.controller.js";

const router = express.Router();


router.post(
  "/",
  authMiddleware,
  createViewValidation,
  validateMiddleware,
  createViewController
);


router.get(
  "/post/:postId",
  authMiddleware,
  getPostViewsController
);


router.get(
  "/story/:storyId",
  authMiddleware,
  getStoryViewsController
);


router.delete(
  "/:viewId",
  authMiddleware,
  viewIdValidation,
  validateMiddleware,
  deleteViewController
);


export default router;