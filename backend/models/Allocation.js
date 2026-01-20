const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");
const Resource = require("./Resource");

const Allocation = sequelize.define("Allocation", {
  status: {
    type: DataTypes.ENUM("PENDING", "APPROVED", "REJECTED"),
    defaultValue: "PENDING"
  }
});

User.hasMany(Allocation, { foreignKey: "userId" });
Allocation.belongsTo(User, { foreignKey: "userId" });

Resource.hasMany(Allocation, { foreignKey: "resourceId" });
Allocation.belongsTo(Resource, { foreignKey: "resourceId" });

module.exports = Allocation;
