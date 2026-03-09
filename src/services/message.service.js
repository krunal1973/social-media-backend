import Message from "../models/message.model.js";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";

export const sendMessageService = async (data) => {

  const receiverExists = await User.findById(data.receiver);

  if (!receiverExists) {
    throw new ApiError(404, "Receiver not found");
  }

  const message = await Message.create({
    sender: data.senderId,
    receiver: data.receiver,
    content: data.content
  });

  return message;
};

export const getConversationService = async (userId, receiverId) => {

  const messages = await Message.find({
    $or: [
      { sender: userId, receiver: receiverId },
      { sender: receiverId, receiver: userId }
    ]
  })
  .sort({ createdAt: 1 });

  return messages;
};

export const markMessageReadService = async (messageId, userId) => {

  const message = await Message.findById(messageId);

  if (!message) {
    throw new ApiError(404, "Message not found");
  }

  if (message.receiver.toString() !== userId.toString()) {
    throw new ApiError(403, "Not allowed");
  }

  message.isRead = true;

  await message.save();

  return message;
};

export const deleteMessageService = async (messageId, userId) => {

  const message = await Message.findById(messageId);

  if (!message) {
    throw new ApiError(404, "Message not found");
  }

  if (message.sender.toString() !== userId.toString()) {
    throw new ApiError(403, "You can delete only your messages");
  }

  await message.deleteOne();

  return true;
};