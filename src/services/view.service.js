import View from "../models/view.model.js";
import ApiError from "../utils/ApiError.js";

export const createViewService = async (data) => {

  const view = await View.create(data);

  return view;

};


export const getPostViewsService = async (postId) => {

  const views = await View.find({ post: postId })
    .populate("viewer","name email");

  return views;

};


export const getStoryViewsService = async (storyId) => {

  const views = await View.find({ story: storyId })
    .populate("viewer","name email");

  return views;

};


export const deleteViewService = async (viewId) => {

  const view = await View.findByIdAndDelete(viewId);

  if(!view){
    throw new ApiError(404,"View not found");
  }

  return view;

};