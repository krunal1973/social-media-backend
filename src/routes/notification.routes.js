import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import validateMiddleware from "../middlewares/validate.middleware.js";

import {
  createNotificationValidation,
  notificationIdValidation
} from "../validations/notification.validation.js";

import {
  createNotificationController,
  getUserNotificationsController,
  markNotificationReadController,
  deleteNotificationController
} from "../controllers/notification.controller.js";

const router = express.Router();


router.post(
  "/",
  authMiddleware,
  createNotificationValidation,
  validateMiddleware,
  createNotificationController
);


router.get(
  "/",
  authMiddleware,
  getUserNotificationsController
);


router.patch(
  "/:notificationId/read",
  authMiddleware,
  notificationIdValidation,
  validateMiddleware,
  markNotificationReadController
);


router.delete(
  "/:notificationId",
  authMiddleware,
  notificationIdValidation,
  validateMiddleware,
  deleteNotificationController
);


export default router;