import { body, param } from "express-validator";

export const createReportValidation = [
  body("reason")
    .notEmpty()
    .withMessage("Reason is required")
    .isString()
    .withMessage("Reason must be string")
    .trim(),

  body("post")
    .optional()
    .isMongoId()
    .withMessage("Invalid post id"),

  body("comment")
    .optional()
    .isMongoId()
    .withMessage("Invalid comment id"),

  body("targetUser")
    .optional()
    .isMongoId()
    .withMessage("Invalid user id")
];

export const updateReportStatusValidation = [
  param("id")
    .notEmpty()
    .withMessage("Report id is required")
    .isMongoId()
    .withMessage("Invalid report id"),

  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["pending", "reviewed", "resolved"])
    .withMessage("Invalid report status")
];