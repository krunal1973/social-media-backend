import * as blockService from "../services/block.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const blockUser = async (req, res, next) => {
  try {

    const block = await blockService.blockUserService(
      req.user._id,
      req.body.blocked
    );

    return res.status(201).json(
      new ApiResponse(201, block, "User blocked successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const unblockUser = async (req, res, next) => {
  try {

    await blockService.unblockUserService(
      req.user._id,
      req.params.userId
    );

    return res.json(
      new ApiResponse(200, null, "User unblocked successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getBlockedUsers = async (req, res, next) => {
  try {

    const users = await blockService.getBlockedUsersService(req.user._id);

    return res.json(
      new ApiResponse(200, users, "Blocked users fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};