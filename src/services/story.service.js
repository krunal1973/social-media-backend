import Story from "../models/story.model.js";
import ApiError from "../utils/ApiError.js";

export const createStoryService = async (data) => {

  const story = await Story.create({
    user: data.userId,
    mediaUrl: data.mediaUrl,
    mediaType: data.mediaType,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });

  return story;
};

export const getUserStoriesService = async (userId) => {

  const stories = await Story.find({
    user: userId,
    expiresAt: { $gt: new Date() }
  }).sort({ createdAt: -1 });

  return stories;
};

export const getStoryByIdService = async (storyId) => {

  const story = await Story.findById(storyId).populate("user", "username profilePic");

  if (!story) {
    throw new ApiError(404, "Story not found");
  }

  return story;
};

export const deleteStoryService = async (storyId, userId) => {

  const story = await Story.findById(storyId);

  if (!story) {
    throw new ApiError(404, "Story not found");
  }

  if (story.user.toString() !== userId.toString()) {
    throw new ApiError(403, "You are not allowed to delete this story");
  }

  await story.deleteOne();

  return true;
};