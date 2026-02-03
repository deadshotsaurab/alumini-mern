import bcrypt from 'bcrypt';
import path from 'path';
import { AlumnusBio, User } from '../models/index.js';

/**
 * Get list of all alumni
 */
export async function alumniList(req, res, next) {
  try {
    const alumni = await AlumnusBio.findAll({ order: [['name', 'ASC']] });
    res.status(200).json({
      success: true,
      count: alumni.length,
      data: alumni,
      message: alumni.length
        ? "Here's the list of alumni sorted by name."
        : "No alumni found yet."
    });
  } catch (err) {
    console.error("Error fetching alumni list:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Get a single alumnus by ID
 */
export async function alumnus(req, res, next) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "Alumnus ID is required." });
    }

    const record = await AlumnusBio.findOne({ where: { id } });

    if (!record) {
      return res.status(404).json({ success: false, message: "Alumnus not found." });
    }

    res.status(200).json({ success: true, data: record });
  } catch (err) {
    console.error("Error fetching alumnus:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Update alumnus status
 */
export async function updateAlumnusStatus(req, res, next) {
  try {
    const { id, status } = req.body;

    if (!id || !status) {
      return res.status(400).json({ success: false, message: "Both ID and status are required." });
    }

    const [updated] = await AlumnusBio.update({ status }, { where: { id } });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Alumnus not found or status unchanged." });
    }

    res.status(200).json({ success: true, message: "Alumnus status updated successfully." });
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Delete alumnus
 */
export async function deleteAlumnus(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Alumnus ID is required." });
    }

    const deleted = await AlumnusBio.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Alumnus not found." });
    }

    res.status(200).json({ success: true, message: "Alumnus deleted successfully." });
  } catch (err) {
    console.error("Error deleting alumnus:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Update account details (both AlumnusBio + User)
 */
export async function updateAccount(req, res, next) {
  try {
    console.log("🔧 Processing account update...");

    const alumnusId = parseInt(req.body.alumnus_id, 10);
    const userId = parseInt(req.body.user_id, 10);

    if (!alumnusId || !userId) {
      return res.status(400).json({ success: false, message: "Alumnus ID and User ID are required." });
    }

    // Prepare alumnus bio update
    const bioData = {
      name: req.body.name,
      email: req.body.email,
      gender: req.body.gender,
      batch: req.body.batch,
      course_id: req.body.course_id ? parseInt(req.body.course_id, 10) : null,
      connected_to: req.body.connected_to,
    };

    if (req.file) {
      const fullPath = req.file.path;
      const relPath = path.relative(process.cwd(), fullPath);
      bioData.avatar = relPath.replace(/\\/g, '/');
    }

    // Update AlumnusBio
    const [alumnusUpdated] = await AlumnusBio.update(bioData, { where: { id: alumnusId } });

    // Prepare user update
    const userData = {
      name: req.body.name,
      email: req.body.email,
    };

    if (req.body.password) {
      const hashed = await bcrypt.hash(req.body.password, 10);
      userData.password = hashed;
    }

    // Update User
    const [userUpdated] = await User.update(userData, { where: { id: userId } });

    if (!alumnusUpdated && !userUpdated) {
      return res.status(404).json({ success: false, message: "No updates were made. Please check the IDs." });
    }

    res.status(200).json({
      success: true,
      message: "Account updated successfully.",
      updated: { alumnusUpdated: !!alumnusUpdated, userUpdated: !!userUpdated }
    });
  } catch (err) {
    console.error("Error updating account:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}