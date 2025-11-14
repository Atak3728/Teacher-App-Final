const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Course = require('./Course');

const Student = sequelize.define('Student', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  parentContact: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Active'
  },
  attendancePercentage: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 100
  },
  paymentStatus: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Unpaid'
  }
});

Student.belongsTo(Course);
Course.hasMany(Student);

module.exports = Student;
