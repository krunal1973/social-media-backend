import * as bookmarkService from "../services/bookmark.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createBookmark = async (req,res,next)=>{
  try{

    const bookmark = await bookmarkService.createBookmarkService(
      req.user._id,
      req.body.post
    );

    return res.status(201).json(
      new ApiResponse(201,bookmark,"Post bookmarked successfully")
    );

  }catch(error){
    next(error);
  }
};

export const getUserBookmarks = async (req,res,next)=>{
  try{

    const bookmarks = await bookmarkService.getUserBookmarksService(
      req.user._id
    );

    return res.json(
      new ApiResponse(200,bookmarks,"Bookmarks fetched successfully")
    );

  }catch(error){
    next(error);
  }
};

export const removeBookmark = async (req,res,next)=>{
  try{

    await bookmarkService.removeBookmarkService(
      req.user._id,
      req.params.postId
    );

    return res.json(
      new ApiResponse(200,null,"Bookmark removed successfully")
    );

  }catch(error){
    next(error);
  }
};