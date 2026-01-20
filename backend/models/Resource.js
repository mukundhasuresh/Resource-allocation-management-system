const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Resource = sequelize.define("Resource", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  is_allocated: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

module.exports = Resource;
