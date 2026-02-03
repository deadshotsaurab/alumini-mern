import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const ForumTopic = sequelize.define('ForumTopic', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the forum topic'
  },
  title: {
    type: DataTypes.STRING(250),
    allowNull: false,
    comment: 'Title of the forum topic',
    validate: {
      notEmpty: { msg: 'Topic title cannot be empty' }
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Description/content of the forum topic',
    validate: {
      notEmpty: { msg: 'Topic description cannot be empty' }
    }
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing the user who created the topic'
  },
  date_created: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    comment: 'Timestamp when the topic was created'
  }
}, {
  tableName: 'forum_topics',
  timestamps: false,
  comment: 'Table storing forum topics created by users'
});

// Associations
ForumTopic.associate = (models) => {
  // One-to-many: A topic can have multiple comments
  ForumTopic.hasMany(models.ForumComment, {
    foreignKey: 'topic_id',
    as: 'comments',
    comment: 'All comments under this topic'
  });

  // Each topic belongs to a single user
  ForumTopic.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user',
    comment: 'The user who created this topic'
  });
};

export default ForumTopic;
