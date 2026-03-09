import * as storyService from "../services/story.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createStory = async (req, res, next) => {
  try {

    const story = await storyService.createStoryService({
      userId: req.user._id,
      mediaUrl: req.body.mediaUrl,
      mediaType: req.body.mediaType
    });

    return res.status(201).json(
      new ApiResponse(201, story, "Story created successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getUserStories = async (req, res, next) => {
  try {

    const stories = await storyService.getUserStoriesService(req.params.userId);

    return res.json(
      new ApiResponse(200, stories, "Stories fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getStoryById = async (req, res, next) => {
  try {

    const story = await storyService.getStoryByIdService(req.params.id);

    return res.json(
      new ApiResponse(200, story, "Story fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const deleteStory = async (req, res, next) => {
  try {

    await storyService.deleteStoryService(req.params.id, req.user._id);

    return res.json(
      new ApiResponse(200, null, "Story deleted successfully")
    );

  } catch (error) {
    next(error);
  }
};