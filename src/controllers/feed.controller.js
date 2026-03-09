import * as feedService from "../services/feed.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const generateFeed = async (req, res, next) => {
  try {

    const posts = await feedService.generateFeedService(req.user._id);

    return res.json(
      new ApiResponse(200, posts, "Feed generated successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getUserFeed = async (req, res, next) => {
  try {

    const feed = await feedService.getUserFeedService(req.user._id);

    return res.json(
      new ApiResponse(200, feed, "Feed fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const clearFeed = async (req, res, next) => {
  try {

    await feedService.clearFeedService(req.user._id);

    return res.json(
      new ApiResponse(200, null, "Feed cleared")
    );

  } catch (error) {
    next(error);
  }
};