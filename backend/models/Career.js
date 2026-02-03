import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Career = sequelize.define('Career', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of career record'
  },
  company: {
    type: DataTypes.STRING(250),
    allowNull: false,
    comment: 'Company name for the job'
  },
  location: {
    type: DataTypes.STRING(250),
    allowNull: false,
    comment: 'Job location'
  },
  job_title: {
    type: DataTypes.STRING(250),
    allowNull: false,
    comment: 'Job title or position'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Job description or responsibilities'
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing the user who posted the job'
  },
  date_created: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    comment: 'Record creation timestamp'
  }
}, {
  tableName: 'careers',
  timestamps: false,
  comment: 'Table storing career/job postings shared by users'
});

// Associations
Career.associate = (models) => {
  Career.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user',
    comment: 'Each career is associated with a user'
  });
};

export default Career;
