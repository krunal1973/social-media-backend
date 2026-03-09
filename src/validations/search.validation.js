import { body, param } from "express-validator";

export const createSearchValidation = [
  body("query")
    .notEmpty()
    .withMessage("Search query is required")
    .isString()
    .withMessage("Search query must be string")
    .trim()
];

export const deleteSearchValidation = [
  param("id")
    .notEmpty()
    .withMessage("Search id is required")
    .isMongoId()
    .withMessage("Invalid search id")
];