const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Rol = sequelize.define("Rol", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  }, {
    tableName: "roles",
    timestamps: false,
  });

  return Rol;
};
