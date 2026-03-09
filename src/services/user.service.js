import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const getProfileService = async (userId) => {

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};


export const updateProfileService = async (userId, data) => {

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (data.name) user.name = data.name;
  if (data.email) user.email = data.email;

  await user.save();

  return user;
};


export const changePasswordService = async (userId, data) => {

  const { currentPassword, newPassword } = data;

  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isMatch = await user.comparePassword(currentPassword);

  if (!isMatch) {
    throw new ApiError(401, "Current password is incorrect");
  }

  user.password = newPassword;

  await user.save();

  return user;
};


export const deleteAccountService = async (userId) => {

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  await user.deleteOne();

  return true;
};