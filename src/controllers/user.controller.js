import asyncHandler from "../utils/asyncHandler.js";

import {
  getProfileService,
  updateProfileService,
  changePasswordService,
  deleteAccountService
} from "../services/user.service.js";

export const getProfileController = asyncHandler(async (req, res) => {

  const user = await getProfileService(req.user.id);

  res.status(200).json({
    success: true,
    data: user
  });

});

export const updateProfileController = asyncHandler(async (req, res) => {

  const user = await updateProfileService(req.user.id, req.body);

  res.status(200).json({
    success: true,
    data: user
  });

});

export const changePasswordController = asyncHandler(async (req, res) => {

  const user = await changePasswordService(req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: "Password updated successfully"
  });

});

export const deleteAccountController = asyncHandler(async (req, res) => {

  await deleteAccountService(req.user.id);

  res.status(200).json({
    success: true,
    message: "Account deleted successfully"
  });

});