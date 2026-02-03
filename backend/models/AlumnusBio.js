import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const AlumnusBio = sequelize.define('AlumnusBio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key'
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Full name of the alumnus'
  },
  gender: {
    type: DataTypes.ENUM('Male', 'Female', 'Other'),
    allowNull: true,
    comment: 'Gender of the alumnus'
  },
  batch: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Graduation batch year'
  },
  course_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing Course table'
  },
  email: {
    type: DataTypes.STRING(250),
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
    comment: 'Email of the alumnus'
  },
  connected_to: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Connections or references'
  },
  avatar: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Profile picture path'
  },
  status: {
    type: DataTypes.BOOLEAN,
    defaultValue: 0,
    comment: '0 = Unverified, 1 = Verified'
  },
  date_created: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
    comment: 'Date of record creation'
  }
}, {
  tableName: 'alumnus_bio',
  timestamps: false,
  comment: 'Table storing alumnus bios and basic details'
});

// Associations
AlumnusBio.associate = (models) => {
  // One-to-one relationship with User
  AlumnusBio.hasOne(models.User, {
    foreignKey: 'alumnus_id',
    as: 'user',
    constraints: false
  });

  // Many-to-one relationship with Course
  AlumnusBio.belongsTo(models.Course, {
    foreignKey: 'course_id',
    as: 'course'
  });
};

export default AlumnusBio;
