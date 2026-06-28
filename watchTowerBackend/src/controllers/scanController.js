import { env } from '../config/env.js';
import { isFallbackMode } from '../config/db.js';
import { Scan } from '../models/Scan.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { analyzeWithAi } from '../services/openaiService.js';
import { sendRiskAlert } from '../services/emailService.js';
import { createMemoryScanModel } from '../utils/memoryStore.js';

export const analyzeScan = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const { type, content } = req.body;
  const analysis = await analyzeWithAi({ type, content });

  const scan = await scanModel.create({
    user: req.user._id,
    type,
    content,
    ...analysis
  });

  if (scan.riskScore >= env.alertRiskThreshold) {
    scan.emailed = await sendRiskAlert({ user: req.user, scan });
    await scan.save();
  }

  res.status(201).json({ scan });
});

export const listScans = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    isFallbackMode()
      ? (await scanModel.find({ user: req.user._id })).slice(skip, skip + limit)
      : scanModel.find({ user: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    scanModel.countDocuments({ user: req.user._id })
  ]);

  res.json({
    items,
    page,
    pages: Math.ceil(total / limit),
    total
  });
});

export const getScan = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const scan = await scanModel.findOne({ _id: req.params.id, user: req.user._id });
  if (!scan) throw new ApiError(404, 'Scan not found');
  res.json({ scan });
});

export const toggleSaved = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const scan = await scanModel.findOne({ _id: req.params.id, user: req.user._id });
  if (!scan) throw new ApiError(404, 'Scan not found');

  scan.saved = req.body.saved ?? !scan.saved;
  await scan.save();
  res.json({ scan });
});

export const getStats = asyncHandler(async (req, res) => {
  const scanModel = isFallbackMode() ? createMemoryScanModel() : Scan;
  const user = req.user._id;
  const [summary, byType, recent] = await Promise.all([
    scanModel.aggregate([
      { $match: { user } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          averageRisk: { $avg: '$riskScore' },
          highRisk: { $sum: { $cond: [{ $gte: ['$riskScore', 65] }, 1, 0] } },
          saved: { $sum: { $cond: ['$saved', 1, 0] } }
        }
      }
    ]),
    scanModel.aggregate([
      { $match: { user } },
      { $group: { _id: '$type', count: { $sum: 1 }, averageRisk: { $avg: '$riskScore' } } },
      { $sort: { count: -1 } }
    ]),
    scanModel.find({ user })
  ]);

  const riskBuckets = await scanModel.aggregate([
    { $match: { user } },
    {
      $bucket: {
        groupBy: '$riskScore',
        boundaries: [0, 35, 65, 85, 101],
        default: 'Unknown',
        output: { count: { $sum: 1 } }
      }
    }
  ]);

  res.json({
    summary: summary[0] || { total: 0, averageRisk: 0, highRisk: 0, saved: 0 },
    byType,
    riskBuckets,
    recent
  });
});
