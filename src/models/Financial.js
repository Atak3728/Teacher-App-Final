const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Financial = sequelize.define('Financial', {
  totalRevenue: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  },
  advances: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  },
  expectedTotal: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  },
  balance: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  }
});

module.exports = Financial;
