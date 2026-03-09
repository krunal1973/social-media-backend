import Notification from "../models/notification.model.js";
import ApiError from "../utils/ApiError.js";

export const createNotificationService = async (data) => {

  const notification = await Notification.create(data);

  return notification;
};


export const getUserNotificationsService = async (userId) => {

  const notifications = await Notification.find({ recipient: userId })
    .populate("sender", "name email")
    .populate("post", "title")
    .sort({ createdAt: -1 });

  return notifications;
};


export const markNotificationReadService = async (notificationId) => {

  const notification = await Notification.findByIdAndUpdate(
    notificationId,
    { isRead: true },
    { new: true }
  );

  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  return notification;
};


export const deleteNotificationService = async (notificationId) => {

  const notification = await Notification.findByIdAndDelete(notificationId);

  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  return notification;
};