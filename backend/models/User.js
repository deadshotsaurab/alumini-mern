import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the user'
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Full name of the user',
    validate: {
      notEmpty: { msg: 'Name cannot be empty' }
    }
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    comment: 'User email address, must be unique',
    validate: {
      isEmail: { msg: 'Must be a valid email address' }
    }
  },
  password: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Hashed password of the user'
  },
  type: {
    type: DataTypes.STRING(10),
    defaultValue: 'Alumnus',
    comment: 'Role of the user: Admin or Alumnus'
  },
  alumnus_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Reference to AlumnusBio if user is an alumnus'
  }
}, {
  tableName: 'users',
  timestamps: false,
  comment: 'Table storing all system users, including admins and alumni'
});

// Associations
User.associate = (models) => {
  // One user can have multiple career entries
  User.hasMany(models.Career, {
    foreignKey: 'user_id',
    as: 'careers',
    comment: 'Career posts made by the user'
  });

  // One user can create multiple forum topics
  User.hasMany(models.ForumTopic, {
    foreignKey: 'user_id',
    as: 'forumTopics',
    comment: 'Forum topics created by the user'
  });

  // One user can comment on multiple forum topics
  User.hasMany(models.ForumComment, {
    foreignKey: 'user_id',
    as: 'forumComments',
    comment: 'Forum comments made by the user'
  });

  // One user can participate in multiple events
  User.hasMany(models.EventCommit, {
    foreignKey: 'user_id',
    as: 'eventCommits',
    comment: 'Event participations of the user'
  });

  // User belongs to an alumni bio record (if applicable)
  User.belongsTo(models.AlumnusBio, {
    foreignKey: 'alumnus_id',
    as: 'bio',
    constraints: false,
    comment: 'Associated alumni bio if user is an alumnus'
  });
};

export default User;
