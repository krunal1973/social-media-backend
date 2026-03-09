import { body, param } from "express-validator";

export const createAttachmentValidation = [
  body("url")
    .notEmpty()
    .withMessage("Attachment URL is required")
    .isString()
    .withMessage("URL must be string")
    .trim(),

  body("type")
    .notEmpty()
    .withMessage("Attachment type is required")
    .isIn(["image","video","document"])
    .withMessage("Invalid attachment type"),

  body("size")
    .optional()
    .isNumeric()
    .withMessage("Size must be a number"),

  body("post")
    .optional()
    .isMongoId()
    .withMessage("Invalid post id"),

  body("message")
    .optional()
    .isMongoId()
    .withMessage("Invalid message id")
];

export const attachmentIdValidation = [
  param("id")
    .notEmpty()
    .withMessage("Attachment id is required")
    .isMongoId()
    .withMessage("Invalid attachment id")
];