import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const registerService = async (data) => {

  const { name, email, password } = data;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(400, "Email already registered");
  }

  const user = await User.create({
    name,
    email,
    password
  });

  return user;
};


export const loginService = async (data) => {

  const { email, password } = data;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password");
  }

  return user;
};