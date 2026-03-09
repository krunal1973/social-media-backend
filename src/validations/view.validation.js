import { body, param } from "express-validator";

export const createViewValidation = [

  body("viewer")
    .notEmpty().withMessage("viewer is required")
    .bail()
    .isMongoId().withMessage("invalid viewer id"),

  body("story")
    .optional()
    .isMongoId().withMessage("invalid story id"),

  body("post")
    .optional()
    .isMongoId().withMessage("invalid post id")

];

export const viewIdValidation = [

  param("viewId")
    .notEmpty().withMessage("view id is required")
    .bail()
    .isMongoId().withMessage("invalid view id")

];