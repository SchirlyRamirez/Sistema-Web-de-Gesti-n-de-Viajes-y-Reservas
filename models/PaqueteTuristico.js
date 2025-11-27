const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const PaqueteTuristico = sequelize.define("PaqueteTuristico", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    destino: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    precio: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
    },
    cupos: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: "paquetes",
    timestamps: true,
  });

  return PaqueteTuristico;
};
