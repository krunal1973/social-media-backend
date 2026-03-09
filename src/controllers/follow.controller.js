import * as followService from "../services/follow.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const followUser = async (req, res, next) => {
  try {

    const follow = await followService.followUserService(
      req.user._id,
      req.body.following
    );

    return res.status(201).json(
      new ApiResponse(201, follow, "User followed successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const unfollowUser = async (req, res, next) => {
  try {

    await followService.unfollowUserService(
      req.user._id,
      req.params.userId
    );

    return res.json(
      new ApiResponse(200, null, "User unfollowed successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getFollowers = async (req, res, next) => {
  try {

    const followers = await followService.getFollowersService(
      req.params.userId
    );

    return res.json(
      new ApiResponse(200, followers, "Followers fetched")
    );

  } catch (error) {
    next(error);
  }
};

export const getFollowing = async (req, res, next) => {
  try {

    const following = await followService.getFollowingService(
      req.params.userId
    );

    return res.json(
      new ApiResponse(200, following, "Following fetched")
    );

  } catch (error) {
    next(error);
  }
};