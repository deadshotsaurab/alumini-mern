import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Event = sequelize.define('Event', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the event'
  },
  title: {
    type: DataTypes.STRING(250),
    allowNull: false,
    comment: 'Title of the event',
    validate: {
      notEmpty: { msg: 'Event title cannot be empty' }
    }
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Event description/content',
    validate: {
      notEmpty: { msg: 'Event content cannot be empty' }
    }
  },
  schedule: {
    type: DataTypes.DATE,
    allowNull: false,
    comment: 'Scheduled date and time for the event',
    validate: {
      isDate: { msg: 'Schedule must be a valid date' }
    }
  },
  banner: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '',
    comment: 'Path to the event banner image'
  },
  date_created: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    comment: 'Record creation timestamp'
  }
}, {
  tableName: 'events',
  timestamps: false,
  comment: 'Table storing all events',
  hooks: {
    beforeCreate: (event) => {
      // Ensure schedule is in proper date format
      event.schedule = new Date(event.schedule);
    }
  }
});

// Associations
Event.associate = (models) => {
  // One-to-many: An event can have multiple commits/participants
  Event.hasMany(models.EventCommit, {
    foreignKey: 'event_id',
    as: 'commits',
    comment: 'All users who have committed or are participating in this event'
  });
};

export default Event;
