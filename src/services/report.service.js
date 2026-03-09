import Report from "../models/report.model.js";
import ApiError from "../utils/ApiError.js";

export const createReportService = async (data) => {

  const report = await Report.create({
    reporter: data.userId,
    post: data.post,
    comment: data.comment,
    targetUser: data.targetUser,
    reason: data.reason
  });

  return report;
};

export const getAllReportsService = async () => {

  const reports = await Report.find()
    .populate("reporter", "username")
    .populate("post")
    .populate("comment")
    .populate("targetUser", "username")
    .sort({ createdAt: -1 });

  return reports;
};

export const updateReportStatusService = async (reportId, status) => {

  const report = await Report.findById(reportId);

  if (!report) {
    throw new ApiError(404, "Report not found");
  }

  report.status = status;

  await report.save();

  return report;
};

export const deleteReportService = async (reportId) => {

  const report = await Report.findById(reportId);

  if (!report) {
    throw new ApiError(404, "Report not found");
  }

  await report.deleteOne();

  return true;
};