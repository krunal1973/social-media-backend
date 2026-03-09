import Follow from "../models/follow.model.js";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const followUserService = async (followerId, followingId) => {

  if (followerId.toString() === followingId.toString()) {
    throw new ApiError(400, "You cannot follow yourself");
  }

  const userExists = await User.findById(followingId);

  if (!userExists) {
    throw new ApiError(404, "User not found");
  }

  const follow = await Follow.create({
    follower: followerId,
    following: followingId
  });

  return follow;
};

export const unfollowUserService = async (followerId, followingId) => {

  const follow = await Follow.findOne({
    follower: followerId,
    following: followingId
  });

  if (!follow) {
    throw new ApiError(404, "Follow relationship not found");
  }

  await follow.deleteOne();

  return true;
};

export const getFollowersService = async (userId) => {

  const followers = await Follow.find({ following: userId })
    .populate("follower", "username profilePic");

  return followers;
};

export const getFollowingService = async (userId) => {

  const following = await Follow.find({ follower: userId })
    .populate("following", "username profilePic");

  return following;
};