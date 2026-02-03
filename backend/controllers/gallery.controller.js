import { Gallery } from '../models/Index.js';
import fs from 'fs';
import path from 'path';

/**
 * List all gallery images
 */
export async function listGallery(req, res, next) {
  try {
    const images = await Gallery.findAll({ order: [['id', 'DESC']] });

    res.status(200).json({
      success: true,
      count: images.length,
      data: images,
      message: images.length
        ? "Here’s the gallery collection."
        : "No images found in the gallery."
    });
  } catch (err) {
    console.error("Error fetching gallery:", err);
    next(err);
  }
}

/**
 * Add a new gallery image
 */
export async function addGallery(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is required."
      });
    }

    const record = await Gallery.create({
      image_path: req.file.path.replace(/\\/g, '/'), // cross-platform friendly
      about: req.body.about || ''
    });

    res.status(201).json({
      success: true,
      message: "Image added to gallery successfully.",
      data: record
    });
  } catch (err) {
    console.error("Error adding gallery image:", err);
    next(err);
  }
}

/**
 * Delete a gallery image
 */
export async function deleteGallery(req, res, next) {
  try {
    const { id } = req.params;
    const img = await Gallery.findByPk(id);

    if (!img) {
      return res.status(404).json({ success: false, message: "Gallery image not found." });
    }

    // Delete file if exists
    const filePath = path.resolve(img.image_path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await img.destroy();

    res.status(200).json({
      success: true,
      message: "Gallery image deleted successfully."
    });
  } catch (err) {
    console.error("Error deleting gallery image:", err);
    next(err);
  }
}
