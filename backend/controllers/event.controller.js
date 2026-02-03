import { Op, literal } from 'sequelize';
import { Event, EventCommit } from '../models/Index.js';

/**
 * List all events with commits
 */
export async function listEvents(req, res, next) {
  try {
    const events = await Event.findAll({
      include: { model: EventCommit, as: 'commits' },
      order: [['schedule', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: events.length,
      data: events,
      message: events.length
        ? "Here’s the list of all events."
        : "No events found."
    });
  } catch (err) {
    console.error("Error fetching events:", err);
    next(err);
  }
}

/**
 * Add a new event
 */
export async function addEvent(req, res, next) {
  try {
    const { title, schedule, description } = req.body;

    if (!title || !schedule) {
      return res.status(400).json({
        success: false,
        message: "Event title and schedule are required."
      });
    }

    const newEvent = await Event.create(req.body);

    res.status(201).json({
      success: true,
      message: "Event created successfully.",
      data: newEvent
    });
  } catch (err) {
    console.error("Error adding event:", err);
    next(err);
  }
}

/**
 * Update an event
 */
export async function updateEvent(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Event ID is required." });
    }

    const [updated] = await Event.update(req.body, { where: { id } });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Event not found or no changes made." });
    }

    res.status(200).json({ success: true, message: "Event updated successfully." });
  } catch (err) {
    console.error("Error updating event:", err);
    next(err);
  }
}

/**
 * Delete an event
 */
export async function deleteEvent(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Event ID is required." });
    }

    const deleted = await Event.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Event not found." });
    }

    res.status(200).json({ success: true, message: "Event deleted successfully." });
  } catch (err) {
    console.error("Error deleting event:", err);
    next(err);
  }
}

/**
 * Participate in an event
 */
export async function participateEvent(req, res, next) {
  try {
    const { userId, eventId } = req.body;

    if (!userId || !eventId) {
      return res.status(400).json({
        success: false,
        message: "userId and eventId are required to participate."
      });
    }

    const participation = await EventCommit.create(req.body);

    res.status(201).json({
      success: true,
      message: "Participation recorded successfully.",
      data: participation
    });
  } catch (err) {
    console.error("Error participating in event:", err);
    next(err);
  }
}

/**
 * Check if user has participated in an event
 */
export async function checkParticipation(req, res, next) {
  try {
    const { userId, eventId } = req.body;

    if (!userId || !eventId) {
      return res.status(400).json({
        success: false,
        message: "userId and eventId are required to check participation."
      });
    }

    const exists = await EventCommit.findOne({ where: { userId, eventId } });

    res.status(200).json({
      success: true,
      participated: !!exists,
      message: exists
        ? "User has already participated in this event."
        : "User has not participated yet."
    });
  } catch (err) {
    console.error("Error checking participation:", err);
    next(err);
  }
}

/**
 * List upcoming events
 */
export async function upcomingEvents(req, res, next) {
  try {
    const events = await Event.findAll({
      where: { schedule: { [Op.gte]: literal('CURRENT_TIMESTAMP') } },
      order: [['schedule', 'ASC']]
    });

    res.status(200).json({
      success: true,
      count: events.length,
      data: events,
      message: events.length
        ? "Here are the upcoming events."
        : "No upcoming events found."
    });
  } catch (err) {
    console.error("Error fetching upcoming events:", err);
    next(err);
  }
}
