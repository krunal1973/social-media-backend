import * as messageService from "../services/message.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const sendMessage = async (req, res, next) => {
  try {

    const message = await messageService.sendMessageService({
      senderId: req.user._id,
      receiver: req.body.receiver,
      content: req.body.content
    });

    return res.status(201).json(
      new ApiResponse(201, message, "Message sent successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getConversation = async (req, res, next) => {
  try {

    const messages = await messageService.getConversationService(
      req.user._id,
      req.params.userId
    );

    return res.json(
      new ApiResponse(200, messages, "Conversation fetched")
    );

  } catch (error) {
    next(error);
  }
};

export const markMessageRead = async (req, res, next) => {
  try {

    const message = await messageService.markMessageReadService(
      req.params.id,
      req.user._id
    );

    return res.json(
      new ApiResponse(200, message, "Message marked as read")
    );

  } catch (error) {
    next(error);
  }
};

export const deleteMessage = async (req, res, next) => {
  try {

    await messageService.deleteMessageService(
      req.params.id,
      req.user._id
    );

    return res.json(
      new ApiResponse(200, null, "Message deleted")
    );

  } catch (error) {
    next(error);
  }
};