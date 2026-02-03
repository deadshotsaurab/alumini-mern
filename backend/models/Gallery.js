import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.js';

const Gallery = sequelize.define('Gallery', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    comment: 'Primary key of the gallery image'
  },
  image_path: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Path or URL of the image file',
    validate: {
      notEmpty: { msg: 'Image path cannot be empty' }
    }
  },
  about: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Description or information about the image',
    defaultValue: '',
  },
  created: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    comment: 'Timestamp when the image was added'
  }
}, {
  tableName: 'gallery',
  timestamps: false,
  comment: 'Table storing gallery images and their details'
});

export default Gallery;
