import { Course } from '../models/Index.js';

/**
 * Get all courses
 */
export async function listCourses(req, res, next) {
  try {
    const courses = await Course.findAll({ order: [['id', 'ASC']] });

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
      message: courses.length
        ? "Here’s the list of available courses."
        : "No courses found."
    });
  } catch (err) {
    console.error("Error fetching courses:", err);
    next(err);
  }
}

/**
 * Add a new course
 */
export async function addCourse(req, res, next) {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Course name is required."
      });
    }

    const newCourse = await Course.create(req.body);

    res.status(201).json({
      success: true,
      message: "Course added successfully.",
      data: newCourse
    });
  } catch (err) {
    console.error("Error adding course:", err);
    next(err);
  }
}

/**
 * Update a course
 */
export async function updateCourse(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Course ID is required." });
    }

    const [updated] = await Course.update(req.body, { where: { id } });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Course not found or no changes made."
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully."
    });
  } catch (err) {
    console.error("Error updating course:", err);
    next(err);
  }
}

/**
 * Delete a course
 */
export async function deleteCourse(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Course ID is required." });
    }

    const deleted = await Course.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Course not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully."
    });
  } catch (err) {
    console.error("Error deleting course:", err);
    next(err);
  }
}
