import { body, param } from "express-validator";

export const blockUserValidation = [
  body("blocked")
    .notEmpty()
    .withMessage("User id is required")
    .isMongoId()
    .withMessage("Invalid user id")
];

export const userIdValidation = [
  param("userId")
    .notEmpty()
    .withMessage("User id is required")
    .isMongoId()
    .withMessage("Invalid user id")
];