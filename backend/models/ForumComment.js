import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const ForumComment = sequelize.define('ForumComment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the forum comment'
  },
  topic_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing the forum topic'
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Content of the comment',
    validate: {
      notEmpty: { msg: 'Comment cannot be empty' }
    }
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing the user who posted the comment'
  },
  date_created: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    comment: 'Timestamp when the comment was created'
  }
}, {
  tableName: 'forum_comments',
  timestamps: false,
  comment: 'Table storing comments under forum topics'
});

// Associations
ForumComment.associate = (models) => {
  // Each comment belongs to a single topic
  ForumComment.belongsTo(models.ForumTopic, {
    foreignKey: 'topic_id',
    as: 'topic',
    comment: 'The forum topic this comment belongs to'
  });

  // Each comment belongs to a user
  ForumComment.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user',
    comment: 'The user who posted this comment'
  });
};

export default ForumComment;
