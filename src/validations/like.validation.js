import { body, param } from "express-validator";

export const toggleLikeValidation = [
  body("postId")
    .notEmpty().withMessage("post id is required")
    .bail()
    .isMongoId().withMessage("invalid post id")
];


export const postIdParamValidation = [
  param("postId")
    .notEmpty().withMessage("post id is required")
    .bail()
    .isMongoId().withMessage("invalid post id")
];