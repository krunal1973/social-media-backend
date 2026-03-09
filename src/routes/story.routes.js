import express from "express";

import * as storyController from "../controllers/story.controller.js";

import {
  createStoryValidation,
  getStoryValidation,
  deleteStoryValidation
} from "../validations/story.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  createStoryValidation,
  validate,
  storyController.createStory
);

router.get(
  "/user/:userId",
  auth,
  storyController.getUserStories
);

router.get(
  "/:id",
  auth,
  getStoryValidation,
  validate,
  storyController.getStoryById
);

router.delete(
  "/:id",
  auth,
  deleteStoryValidation,
  validate,
  storyController.deleteStory
);

export default router;