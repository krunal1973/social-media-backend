import {body} from "express-validator";

export const registerValidation = [
    body("name").notEmpty()
    .withMessage("Name is required")
    .trim()
    .isLength({min:2, max:50})
    .withMessage("Name must be between 2 and 50 characters"),
    
    body("email").notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
    
    body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters")
];

export const loginValidation = [

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")

];