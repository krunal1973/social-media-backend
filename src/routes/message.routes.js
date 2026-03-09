import express from "express";

import * as messageController from "../controllers/message.controller.js";

import {
  sendMessageValidation,
  messageIdValidation
} from "../validations/message.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  sendMessageValidation,
  validate,
  messageController.sendMessage
);

router.get(
  "/conversation/:userId",
  auth,
  messageController.getConversation
);

router.patch(
  "/:id/read",
  auth,
  messageIdValidation,
  validate,
  messageController.markMessageRead
);

router.delete(
  "/:id",
  auth,
  messageIdValidation,
  validate,
  messageController.deleteMessage
);

export default router;