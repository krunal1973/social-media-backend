import { body, param } from "express-validator";

export const createBookmarkValidation = [
  body("post")
    .notEmpty()
    .withMessage("Post id is required")
    .isMongoId()
    .withMessage("Invalid post id")
];

export const bookmarkIdValidation = [
  param("id")
    .notEmpty()
    .withMessage("Bookmark id is required")
    .isMongoId()
    .withMessage("Invalid bookmark id")
];

export const postIdValidation = [
  param("postId")
    .notEmpty()
    .withMessage("Post id is required")
    .isMongoId()
    .withMessage("Invalid post id")
];