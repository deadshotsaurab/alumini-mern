import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const SystemSetting = sequelize.define('SystemSetting', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the system setting record'
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Name of the organization or system',
    validate: {
      notEmpty: { msg: 'Name cannot be empty' }
    }
  },
  email: {
    type: DataTypes.STRING(200),
    allowNull: false,
    comment: 'Official email address',
    validate: {
      isEmail: { msg: 'Must be a valid email address' }
    }
  },
  contact: {
    type: DataTypes.STRING(20),
    allowNull: false,
    comment: 'Contact number of the system or organization',
    validate: {
      notEmpty: { msg: 'Contact cannot be empty' }
    }
  },
  cover_img: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Path to the cover image'
  },
  about_content: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'About content or description for the system',
    defaultValue: ''
  }
}, {
  tableName: 'system_settings',
  timestamps: false,
  comment: 'Table storing global system settings like name, email, contact, and about content'
});

export default SystemSetting;
