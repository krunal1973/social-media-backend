import Post from "../models/post.model.js";
import ApiError from "../utils/ApiError.js";

export const createPostService = async (data) =>{
    const post = await Post.create(data);

    return post;
};

export const getPostService = async (postId) => {
    const post = await Post.findById(postId).populate("author")
    if (!post) {
        throw new ApiError(404,"Post not found");
    }
    return post;
};

export const updatePostService = async (postId,data) =>{
    const post = await Post.findByIdAndUpdate(postId,data,{new:true, runValidators:true});
    if (!post) {
        throw new ApiError(404,"Post not found");
    }
    return post;
};

export const deletePostService = async (postId) =>{
    const post = await Post.findByIdAndDelete(postId);
    if (!post) {
        throw new ApiError(404,"Post not found");
    }
    return post;
}

export const getUserPostsService = async (userId) => { 
    const posts = await Post.find({ author: userId }) 
    .sort({ createdAt: -1 }); 
    return posts; 
}; 