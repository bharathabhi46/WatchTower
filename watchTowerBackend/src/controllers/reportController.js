import { Scan } from '../models/Scan.js';
import { isFallbackMode } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { buildTextReport } from '../utils/reportBuilder.js';
import { createMemoryScanModel } from '../utils/memoryStore.js';

export const savedReports = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const items = await scanModel.find({ user: req.user._id, saved: true });
  res.json({ items });
});

export const downloadReport = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const scan = await scanModel.findOne({ _id: req.params.id, user: req.user._id });
  if (!scan) throw new ApiError(404, 'Report not found');

  const report = buildTextReport(scan);
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Content-Disposition', `attachment; filename="watchtower-report-${scan._id}.txt"`);
  res.send(report);
});
