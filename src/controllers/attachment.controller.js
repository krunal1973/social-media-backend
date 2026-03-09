import * as attachmentService from "../services/attachment.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createAttachment = async (req,res,next)=>{
  try{

    const attachment = await attachmentService.createAttachmentService({
      userId:req.user._id,
      url:req.body.url,
      type:req.body.type,
      size:req.body.size,
      post:req.body.post,
      message:req.body.message
    });

    return res.status(201).json(
      new ApiResponse(201,attachment,"Attachment uploaded successfully")
    );

  }catch(error){
    next(error);
  }
};

export const getPostAttachments = async (req,res,next)=>{
  try{

    const attachments = await attachmentService.getPostAttachmentsService(
      req.params.postId
    );

    return res.json(
      new ApiResponse(200,attachments,"Post attachments fetched")
    );

  }catch(error){
    next(error);
  }
};

export const getMessageAttachments = async (req,res,next)=>{
  try{

    const attachments = await attachmentService.getMessageAttachmentsService(
      req.params.messageId
    );

    return res.json(
      new ApiResponse(200,attachments,"Message attachments fetched")
    );

  }catch(error){
    next(error);
  }
};

export const deleteAttachment = async (req,res,next)=>{
  try{

    await attachmentService.deleteAttachmentService(
      req.params.id,
      req.user._id
    );

    return res.json(
      new ApiResponse(200,null,"Attachment deleted successfully")
    );

  }catch(error){
    next(error);
  }
};