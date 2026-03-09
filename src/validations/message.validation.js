import { body, param } from "express-validator";

export const sendMessageValidation = [
  body("receiver")
    .notEmpty()
    .withMessage("Receiver id is required")
    .isMongoId()
    .withMessage("Invalid receiver id"),

  body("content")
    .notEmpty()
    .withMessage("Message content is required")
    .isString()
    .withMessage("Content must be string")
    .isLength({ max: 2000 })
    .withMessage("Message cannot exceed 2000 characters")
    .trim()
];

export const messageIdValidation = [
  param("id")
    .notEmpty()
    .withMessage("Message id is required")
    .isMongoId()
    .withMessage("Invalid message id")
];