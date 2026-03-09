import express from "express";

import * as feedController from "../controllers/feed.controller.js";

import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get(
  "/",
  auth,
  feedController.getUserFeed
);

router.get(
  "/generate",
  auth,
  feedController.generateFeed
);

router.delete(
  "/",
  auth,
  feedController.clearFeed
);

export default router;