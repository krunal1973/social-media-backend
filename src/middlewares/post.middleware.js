import Post from "../models/post.model.js";
import ApiError from "../utils/ApiError.js";

const postOwnerMiddleware = async (req,res,next) => {
    try {
        const {postId} = req.params;

        const post = await Post.findById(postId);

        if (!post) {
            return next(new ApiError(404,"Post not found"));
        }

        if (post.author.toString() !== req.user._id.toString()) {
            return next(new ApiError(403,"You are not allowed to modify this post"));
        }
        req.post = post;
        next();
    } catch (error) {
        next(error);
    }
};

export default postOwnerMiddleware;