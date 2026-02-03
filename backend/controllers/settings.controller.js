import { SystemSetting } from '../models/Index.js';

/**
 * Get all system settings
 */
export async function getSettings(req, res, next) {
  try {
    const settings = await SystemSetting.findAll();

    res.status(200).json({
      success: true,
      count: settings.length,
      data: settings,
      message: settings.length
        ? "System settings fetched successfully."
        : "No system settings found."
    });
  } catch (err) {
    console.error("Error fetching system settings:", err);
    next(err);
  }
}
