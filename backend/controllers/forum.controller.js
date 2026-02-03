import { ForumTopic, ForumComment, User } from '../models/Index.js';

/**
 * List all forum topics
 */
export async function listForums(req, res, next) {
  try {
    const forums = await ForumTopic.findAll({
      include: { model: User, as: 'user', attributes: ['name'] },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: forums.length,
      data: forums,
      message: forums.length
        ? "Here’s the list of forum topics."
        : "No forum topics found."
    });
  } catch (err) {
    console.error("Error fetching forums:", err);
    next(err);
  }
}

/**
 * Add a new forum topic
 */
export async function addForum(req, res, next) {
  try {
    const { title, description, user_id } = req.body;

    if (!title || !user_id) {
      return res.status(400).json({
        success: false,
        message: "Title and user ID are required to create a forum topic."
      });
    }

    const topic = await ForumTopic.create(req.body);

    res.status(201).json({
      success: true,
      message: "Forum topic created successfully.",
      data: topic
    });
  } catch (err) {
    console.error("Error adding forum topic:", err);
    next(err);
  }
}

/**
 * Update a forum topic
 */
export async function updateForum(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ success: false, message: "Forum topic ID is required." });

    const [updated] = await ForumTopic.update(req.body, { where: { id } });

    if (!updated) return res.status(404).json({ success: false, message: "Forum topic not found or no changes made." });

    res.status(200).json({ success: true, message: "Forum topic updated successfully." });
  } catch (err) {
    console.error("Error updating forum topic:", err);
    next(err);
  }
}

/**
 * Delete a forum topic
 */
export async function deleteForum(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ success: false, message: "Forum topic ID is required." });

    const deleted = await ForumTopic.destroy({ where: { id } });

    if (!deleted) return res.status(404).json({ success: false, message: "Forum topic not found." });

    res.status(200).json({ success: true, message: "Forum topic deleted successfully." });
  } catch (err) {
    console.error("Error deleting forum topic:", err);
    next(err);
  }
}

/**
 * List comments for a forum topic
 */
export async function listComments(req, res, next) {
  try {
    const { topicId } = req.params;

    const comments = await ForumComment.findAll({
      where: { topic_id: topicId },
      include: { model: User, as: 'user', attributes: ['name'] },
      order: [['id', 'ASC']]
    });

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
      message: comments.length
        ? "Here are the comments for this topic."
        : "No comments yet for this topic."
    });
  } catch (err) {
    console.error("Error fetching comments:", err);
    next(err);
  }
}

/**
 * Add a comment to a forum topic
 */
export async function addComment(req, res, next) {
  try {
    const { comment, user_id } = req.body;
    const { topicId } = req.params;

    if (!comment || !user_id) {
      return res.status(400).json({
        success: false,
        message: "Comment text and user ID are required."
      });
    }

    const payload = { comment, user_id, topic_id: +topicId };
    const newComment = await ForumComment.create(payload);

    res.status(201).json({
      success: true,
      message: "Comment added successfully.",
      data: newComment
    });
  } catch (err) {
    console.error("Error adding comment:", err);
    next(err);
  }
}

/**
 * Update a comment
 */
export async function updateComment(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ success: false, message: "Comment ID is required." });

    const [updated] = await ForumComment.update(req.body, { where: { id } });

    if (!updated) return res.status(404).json({ success: false, message: "Comment not found or no changes made." });

    res.status(200).json({ success: true, message: "Comment updated successfully." });
  } catch (err) {
    console.error("Error updating comment:", err);
    next(err);
  }
}

/**
 * Delete a comment
 */
export async function deleteComment(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ success: false, message: "Comment ID is required." });

    const deleted = await ForumComment.destroy({ where: { id } });

    if (!deleted) return res.status(404).json({ success: false, message: "Comment not found." });

    res.status(200).json({ success: true, message: "Comment deleted successfully." });
  } catch (err) {
    console.error("Error deleting comment:", err);
    next(err);
  }
}
