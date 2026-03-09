import express from "express";

import * as bookmarkController from "../controllers/bookmark.controller.js";

import {
  createBookmarkValidation,
  postIdValidation
} from "../validations/bookmark.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  createBookmarkValidation,
  validate,
  bookmarkController.createBookmark
);

router.get(
  "/",
  auth,
  bookmarkController.getUserBookmarks
);

router.delete(
  "/:postId",
  auth,
  postIdValidation,
  validate,
  bookmarkController.removeBookmark
);

export default router;