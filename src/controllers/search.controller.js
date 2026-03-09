import * as searchService from "../services/search.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createSearch = async (req, res, next) => {
  try {

    const search = await searchService.createSearchService({
      userId: req.user._id,
      query: req.body.query
    });

    return res.status(201).json(
      new ApiResponse(201, search, "Search saved successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getUserSearchHistory = async (req, res, next) => {
  try {

    const searches = await searchService.getUserSearchHistoryService(req.user._id);

    return res.json(
      new ApiResponse(200, searches, "Search history fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const deleteSearch = async (req, res, next) => {
  try {

    await searchService.deleteSearchService(req.params.id, req.user._id);

    return res.json(
      new ApiResponse(200, null, "Search history deleted")
    );

  } catch (error) {
    next(error);
  }
};

export const clearSearchHistory = async (req, res, next) => {
  try {

    await searchService.clearSearchHistoryService(req.user._id);

    return res.json(
      new ApiResponse(200, null, "Search history cleared")
    );

  } catch (error) {
    next(error);
  }
};