const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Department = require('./department.model');

// Employee Model
const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  first_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  department_id: {
  type: DataTypes.INTEGER,
  allowNull: false
},
  manager_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'employees',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Employee;

// Relationships

// Employee belongs to Department
Employee.belongsTo(Department, {
  foreignKey: 'department_id',
  onDelete: 'RESTRICT'
});

// Department has many Employees
Department.hasMany(Employee, {
  foreignKey: 'department_id'
});

// Self reference (Manager relationship)
Employee.belongsTo(Employee, {
  as: 'manager',
  foreignKey: 'manager_id',
  onDelete: 'SET NULL'
});

Employee.hasMany(Employee, {
  as: 'subordinates',
  foreignKey: 'manager_id'
});

