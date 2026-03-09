import express from "express";
import { registerController, loginController } from "../controllers/auth.controller.js";
import { registerValidation, loginValidation } from "../validations/auth.validation.js";
import validate from "../middlewares/validate.middleware.js";
const router = express.Router();

router.post("/register",registerValidation,validate,registerController);
router.post("/login",loginValidation,validate,loginController);

export default router;