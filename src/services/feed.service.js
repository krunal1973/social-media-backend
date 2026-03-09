import Feed from "../models/feed.model.js";
import Follow from "../models/follow.model.js";
import Post from "../models/post.model.js";

export const generateFeedService = async (userId) => {

  const following = await Follow.find({ follower: userId }).select("following");

  const followingIds = following.map(f => f.following);

  const posts = await Post.find({
    author: { $in: followingIds }
  })
  .sort({ createdAt: -1 })
  .limit(20);

  return posts;
};


export const getUserFeedService = async (userId) => {

  const feed = await Feed.find({ user: userId })
    .populate({
      path: "post",
      populate: {
        path: "author",
        select: "name email"
      }
    })
    .sort({ createdAt: -1 })
    .limit(20);

  return feed;
};


export const addPostToFeedService = async (userId, postId) => {

  const feed = await Feed.create({
    user: userId,
    post: postId
  });

  return feed;
};


export const clearFeedService = async (userId) => {

  await Feed.deleteMany({ user: userId });

  return true;
};