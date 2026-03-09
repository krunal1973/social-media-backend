import * as reportService from "../services/report.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createReport = async (req, res, next) => {
  try {

    const report = await reportService.createReportService({
      userId: req.user._id,
      post: req.body.post,
      comment: req.body.comment,
      targetUser: req.body.targetUser,
      reason: req.body.reason
    });

    return res.status(201).json(
      new ApiResponse(201, report, "Report submitted successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const getAllReports = async (req, res, next) => {
  try {

    const reports = await reportService.getAllReportsService();

    return res.json(
      new ApiResponse(200, reports, "Reports fetched successfully")
    );

  } catch (error) {
    next(error);
  }
};

export const updateReportStatus = async (req, res, next) => {
  try {

    const report = await reportService.updateReportStatusService(
      req.params.id,
      req.body.status
    );

    return res.json(
      new ApiResponse(200, report, "Report status updated")
    );

  } catch (error) {
    next(error);
  }
};

export const deleteReport = async (req, res, next) => {
  try {

    await reportService.deleteReportService(req.params.id);

    return res.json(
      new ApiResponse(200, null, "Report deleted")
    );

  } catch (error) {
    next(error);
  }
};