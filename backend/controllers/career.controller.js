import { Career, User } from '../models/index.js';

/**
 * Get all careers with user info
 */
export async function listCareers(req, res, next) {
  try {
    const careers = await Career.findAll({
      include: {
        model: User,
        as: 'user',
        attributes: ['id', 'name']
      },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: careers.length,
      data: careers,
      message: careers.length
        ? "Here's the list of available careers."
        : "No careers have been posted yet."
    });
  } catch (err) {
    console.error("Error fetching careers:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Add a new career
 */
export async function addCareer(req, res, next) {
  try {
    const { company, location, job_title, description, user_id } = req.body;

    if (!company || !location || !job_title || !description || !user_id) {
      return res.status(400).json({
        success: false,
        message: "Company, location, job title, description, and user ID are required."
      });
    }

    const newCareer = await Career.create({
      company,
      location, 
      job_title,
      description,
      user_id
    });

    res.status(201).json({
      success: true,
      message: "Career opportunity added successfully.",
      data: newCareer
    });
  } catch (err) {
    console.error("Error adding career:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Update a career
 */
export async function updateCareer(req, res, next) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "Career ID is required." });
    }

    const [updated] = await Career.update(req.body, { where: { id } });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Career not found or no changes made." });
    }

    res.status(200).json({
      success: true,
      message: "Career updated successfully."
    });
  } catch (err) {
    console.error("Error updating career:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Delete a career
 */
export async function deleteCareer(req, res, next) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "Career ID is required." });
    }

    const deleted = await Career.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Career not found." });
    }

    res.status(200).json({
      success: true,
      message: "Career deleted successfully."
    });
  } catch (err) {
    console.error("Error deleting career:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}