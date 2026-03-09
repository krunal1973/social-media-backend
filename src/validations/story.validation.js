import { body, param } from "express-validator";

export const createStoryValidation = [
  body("mediaUrl")
    .notEmpty()
    .withMessage("Media URL is required")
    .isString()
    .withMessage("Media URL must be string")
    .trim(),

  body("mediaType")
    .notEmpty()
    .withMessage("Media type is required")
    .isIn(["image", "video"])
    .withMessage("Media type must be image or video")
];

export const getStoryValidation = [
  param("id")
    .notEmpty()
    .withMessage("Story id is required")
    .isMongoId()
    .withMessage("Invalid story id")
];

export const deleteStoryValidation = [
  param("id")
    .notEmpty()
    .withMessage("Story id is required")
    .isMongoId()
    .withMessage("Invalid story id")
];