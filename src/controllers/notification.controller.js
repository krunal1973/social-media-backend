import {
  createNotificationService,
  getUserNotificationsService,
  markNotificationReadService,
  deleteNotificationService
} from "../services/notification.service.js";

import ApiResponse from "../utils/ApiResponse.js";

export const createNotificationController = async (req,res,next)=>{
  try{

    const notification = await createNotificationService(req.body);

    res.status(201).json(
      new ApiResponse(201,notification,"Notification created")
    );

  }catch(error){
    next(error);
  }
};


export const getUserNotificationsController = async (req,res,next)=>{
  try{

    const notifications = await getUserNotificationsService(req.user._id);

    res.status(200).json(
      new ApiResponse(200,notifications,"Notifications fetched")
    );

  }catch(error){
    next(error);
  }
};


export const markNotificationReadController = async (req,res,next)=>{
  try{

    const { notificationId } = req.params;

    const notification = await markNotificationReadService(notificationId);

    res.status(200).json(
      new ApiResponse(200,notification,"Notification marked as read")
    );

  }catch(error){
    next(error);
  }
};


export const deleteNotificationController = async (req,res,next)=>{
  try{

    const { notificationId } = req.params;

    const notification = await deleteNotificationService(notificationId);

    res.status(200).json(
      new ApiResponse(200,notification,"Notification deleted")
    );

  }catch(error){
    next(error);
  }
};