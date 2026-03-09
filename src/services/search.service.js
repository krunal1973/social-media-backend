import SearchHistory from "../models/searchhistory.model.js";
import ApiError from "../utils/ApiError.js";

export const createSearchService = async (data) => {

  const search = await SearchHistory.create({
    user: data.userId,
    query: data.query
  });

  return search;
};

export const getUserSearchHistoryService = async (userId) => {

  const searches = await SearchHistory.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(20);

  return searches;
};

export const deleteSearchService = async (searchId, userId) => {

  const search = await SearchHistory.findById(searchId);

  if (!search) {
    throw new ApiError(404, "Search history not found");
  }

  if (search.user.toString() !== userId.toString()) {
    throw new ApiError(403, "Not allowed to delete this search history");
  }

  await search.deleteOne();

  return true;
};

export const clearSearchHistoryService = async (userId) => {

  await SearchHistory.deleteMany({ user: userId });

  return true;
};