import { body, param } from "express-validator";

export const createNotificationValidation = [
  body("recipient")
    .notEmpty().withMessage("recipient is required")
    .bail()
    .isMongoId().withMessage("invalid recipient id"),

  body("sender")
    .notEmpty().withMessage("sender is required")
    .bail()
    .isMongoId().withMessage("invalid sender id"),

  body("type")
    .notEmpty().withMessage("type is required")
    .bail()
    .isIn(["like","comment","follow"])
    .withMessage("invalid notification type"),

  body("post")
    .optional()
    .isMongoId().withMessage("invalid post id"),

  body("comment")
    .optional()
    .isMongoId().withMessage("invalid comment id")
];

export const notificationIdValidation = [
  param("notificationId")
    .notEmpty().withMessage("notification id is required")
    .bail()
    .isMongoId().withMessage("invalid notification id")
]; 