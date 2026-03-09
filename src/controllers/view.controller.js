import {
  createViewService,
  getPostViewsService,
  getStoryViewsService,
  deleteViewService
} from "../services/view.service.js";

import ApiResponse from "../utils/ApiResponse.js";

export const createViewController = async (req,res,next)=>{
  try{

    const view = await createViewService(req.body);

    res.status(201).json(
      new ApiResponse(201,view,"View recorded")
    );

  }catch(error){
    next(error);
  }
};


export const getPostViewsController = async (req,res,next)=>{
  try{

    const { postId } = req.params;

    const views = await getPostViewsService(postId);

    res.status(200).json(
      new ApiResponse(200,views,"Post views fetched")
    );

  }catch(error){
    next(error);
  }
};


export const getStoryViewsController = async (req,res,next)=>{
  try{

    const { storyId } = req.params;

    const views = await getStoryViewsService(storyId);

    res.status(200).json(
      new ApiResponse(200,views,"Story views fetched")
    );

  }catch(error){
    next(error);
  }
};


export const deleteViewController = async (req,res,next)=>{
  try{

    const { viewId } = req.params;

    const view = await deleteViewService(viewId);

    res.status(200).json(
      new ApiResponse(200,view,"View deleted")
    );

  }catch(error){
    next(error);
  }
};