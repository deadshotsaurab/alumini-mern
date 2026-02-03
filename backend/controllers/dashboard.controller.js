import { ForumTopic, Career, Event, AlumnusBio } from '../models/Index.js';
import { Op } from 'sequelize';

/**
 * Get dashboard counts for forums, careers, events, upcoming events, and alumni
 */
export async function getCounts(req, res, next) {
  try {
    const today = new Date();

    const [forumCount, jobCount, eventCount, upcomingEventCount, alumniCount] = await Promise.all([
      ForumTopic.count(),
      Career.count(),
      Event.count(),
      Event.count({ where: { schedule: { [Op.gte]: today } } }),
      AlumnusBio.count()
    ]);

    res.status(200).json({
      success: true,
      data: {
        forums: forumCount,
        careers: jobCount,
        events: eventCount,
        upcomingEvents: upcomingEventCount,
        alumni: alumniCount
      },
      message: "Dashboard counts fetched successfully."
    });
  } catch (err) {
    console.error("Error fetching dashboard counts:", err);
    next(err);
  }
}
