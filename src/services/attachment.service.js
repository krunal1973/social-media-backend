import Attachment from "../models/attachment.model.js";
import ApiError from "../utils/ApiError.js";

export const createAttachmentService = async (data) => {

  const attachment = await Attachment.create({
    uploader: data.userId,
    url: data.url,
    type: data.type,
    size: data.size,
    post: data.post,
    message: data.message
  });

  return attachment;
};

export const getPostAttachmentsService = async (postId) => {

  const attachments = await Attachment.find({ post:postId })
  .sort({ createdAt:-1 });

  return attachments;
};

export const getMessageAttachmentsService = async (messageId) => {

  const attachments = await Attachment.find({ message:messageId })
  .sort({ createdAt:-1 });

  return attachments;
};

export const deleteAttachmentService = async (attachmentId,userId)=>{

  const attachment = await Attachment.findById(attachmentId);

  if(!attachment){
    throw new ApiError(404,"Attachment not found");
  }

  if(attachment.uploader.toString() !== userId.toString()){
    throw new ApiError(403,"Not allowed to delete this attachment");
  }

  await attachment.deleteOne();

  return true;
};