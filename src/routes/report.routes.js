import express from "express";

import * as reportController from "../controllers/report.controller.js";

import {
  createReportValidation,
  updateReportStatusValidation
} from "../validations/report.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  createReportValidation,
  validate,
  reportController.createReport
);

router.get(
  "/",
  auth,
  reportController.getAllReports
);

router.patch(
  "/:id/status",
  auth,
  updateReportStatusValidation,
  validate,
  reportController.updateReportStatus
);

router.delete(
  "/:id",
  auth,
  reportController.deleteReport
);

export default router;