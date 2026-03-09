import express from "express";

import * as searchController from "../controllers/search.controller.js";

import {
  createSearchValidation,
  deleteSearchValidation
} from "../validations/search.validation.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  auth,
  createSearchValidation,
  validate,
  searchController.createSearch
);

router.get(
  "/",
  auth,
  searchController.getUserSearchHistory
);

router.delete(
  "/:id",
  auth,
  deleteSearchValidation,
  validate,
  searchController.deleteSearch
);

router.delete(
  "/",
  auth,
  searchController.clearSearchHistory
);

export default router;