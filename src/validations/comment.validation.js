import { body, param } from "express-validator";

export const createCommentValidation = [
  body("post")
    .notEmpty()
    .withMessage("Post id is required")
    .isMongoId()
    .withMessage("Invalid post id"),

  body("content")
    .notEmpty()
    .withMessage("Comment content is required")
    .isString()
    .withMessage("Content must be string")
    .isLength({ max: 1000 })
    .withMessage("Comment cannot exceed 1000 characters")
    .trim()
];

export const commentIdValidation = [
  param("id")
    .notEmpty()
    .withMessage("Comment id is required")
    .isMongoId()
    .withMessage("Invalid comment id")
];