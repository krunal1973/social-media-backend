import Block from "../models/block.model.js";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const blockUserService = async (blockerId, blockedId) => {

  if (blockerId.toString() === blockedId.toString()) {
    throw new ApiError(400, "You cannot block yourself");
  }

  const userExists = await User.findById(blockedId);

  if (!userExists) {
    throw new ApiError(404, "User not found");
  }

  const block = await Block.create({
    blocker: blockerId,
    blocked: blockedId
  });

  return block;
};

export const unblockUserService = async (blockerId, blockedId) => {

  const block = await Block.findOne({
    blocker: blockerId,
    blocked: blockedId
  });

  if (!block) {
    throw new ApiError(404, "Block relationship not found");
  }

  await block.deleteOne();

  return true;
};

export const getBlockedUsersService = async (userId) => {

  const blockedUsers = await Block.find({ blocker: userId })
    .populate("blocked", "username profilePic");

  return blockedUsers;
};