import express, { json } from "express";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";
import likeRoutes from "./routes/like.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import viewRoutes from "./routes/view.routes.js";
import storyRoutes from "./routes/story.routes.js";
import searchRoutes from "./routes/search.routes.js";
import reportRoutes from "./routes/report.routes.js";
import messageRoutes from "./routes/message.routes.js";
import followRoutes from "./routes/follow.routes.js";
import feedRoutes from "./routes/feed.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import blockRoutes from "./routes/block.routes.js";
import bookmarkRoutes from "./routes/bookmark.routes.js";
import attachmentRoutes from "./routes/attachment.routes.js";

const app = express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json({success:true,message:"sever Api runing"});
});


app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/views", viewRoutes);
app.use("/api/stories", storyRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/follows", followRoutes);
app.use("/api/feed", feedRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/blocks", blockRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/attachments", attachmentRoutes);

export default app;