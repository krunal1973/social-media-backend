import { param } from "express-validator";

export const userIdValidation = [
  param("userId")
    .notEmpty()
    .withMessage("User id is required")
    .isMongoId()
    .withMessage("Invalid user id")
];