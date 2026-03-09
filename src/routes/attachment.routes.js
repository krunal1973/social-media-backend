import express from "express";

import * as attachmentController from "../controllers/attachment.controller.js";

import {
  createAttachmentValidation,
  attachmentIdValidation
} from "../validations/attachment.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  createAttachmentValidation,
  validate,
  attachmentController.createAttachment
);

router.get(
  "/post/:postId",
  auth,
  attachmentController.getPostAttachments
);

router.get(
  "/message/:messageId",
  auth,
  attachmentController.getMessageAttachments
);

router.delete(
  "/:id",
  auth,
  attachmentIdValidation,
  validate,
  attachmentController.deleteAttachment
);

export default router;