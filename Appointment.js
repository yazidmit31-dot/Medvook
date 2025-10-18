const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Appointment', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    date: { type: DataTypes.DATE, allowNull: false },
    reason: { type: DataTypes.STRING },
    status: { type: DataTypes.ENUM('pending','confirmed','cancelled','completed'), defaultValue: 'pending' }
  }, { timestamps: true });
};
