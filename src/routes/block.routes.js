import express from "express";

import * as blockController from "../controllers/block.controller.js";

import {
  blockUserValidation,
  userIdValidation
} from "../validations/block.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  blockUserValidation,
  validate,
  blockController.blockUser
);

router.delete(
  "/:userId",
  auth,
  userIdValidation,
  validate,
  blockController.unblockUser
);

router.get(
  "/",
  auth,
  blockController.getBlockedUsers
);

export default router;