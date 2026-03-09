import express from "express";

import {getProfileController,updateProfileController,changePasswordController,deleteAccountController} from "../controllers/user.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { updateProfileValidation, changePasswordValidation } from "../validations/user.validation.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfileController);

router.patch("/profile",authMiddleware,updateProfileValidation,validate,updateProfileController);

router.patch("/change-password",authMiddleware,changePasswordValidation,validate,changePasswordController);

router.delete("/profile", authMiddleware, deleteAccountController);

export default router;