import express from "express";

import * as followController from "../controllers/follow.controller.js";

import {
  followUserValidation,
  userIdValidation
} from "../validations/follow.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  followUserValidation,
  validate,
  followController.followUser
);

router.delete(
  "/:userId",
  auth,
  userIdValidation,
  validate,
  followController.unfollowUser
);

router.get(
  "/followers/:userId",
  auth,
  userIdValidation,
  validate,
  followController.getFollowers
);

router.get(
  "/following/:userId",
  auth,
  userIdValidation,
  validate,
  followController.getFollowing
);

export default router;