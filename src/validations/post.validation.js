import { body, param } from "express-validator";

export const createPostValidation = [
    body("title").notEmpty().withMessage("title is required")
    .bail().isString().withMessage("title must be string")
    .trim().isLength({max:200}).withMessage("title must be in 200 characters"),

    body("content").notEmpty().withMessage("content is required")
    .bail().isString().withMessage("content must be string").trim()
    .isLength({min:5 ,max:5000}).withMessage("content must between 5 to 5000 characters"),
];

export const updatePostValidation = [
    body("title").optional()
    .isString().withMessage("title must be string")
    .trim().isLength({max:200}).withMessage("title must not exceed 200 characters"),

    body("content").optional().isString().withMessage("content must be string").trim()
    .isLength({min:5 ,max:5000}).withMessage("content must between 5 to 5000 characters"),
];

export const postIdValidation = [
    param("postId").notEmpty().withMessage("post id is required")
    .bail().isMongoId().withMessage("invalid post id")
];