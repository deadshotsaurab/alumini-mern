import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Course = sequelize.define('Course', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the course'
  },
  course: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Name of the course',
    validate: {
      notEmpty: { msg: 'Course name cannot be empty' }
    }
  },
  about: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: '',
    comment: 'Description or details about the course'
  }
}, {
  tableName: 'courses',
  timestamps: false,
  comment: 'Table storing courses offered'
});

// Associations
Course.associate = (models) => {
  // One-to-many: A course can have many alumni
  Course.hasMany(models.AlumnusBio, {
    foreignKey: 'course_id',
    as: 'alumni',
    comment: 'Alumni who belong to this course'
  });
};

export default Course;
