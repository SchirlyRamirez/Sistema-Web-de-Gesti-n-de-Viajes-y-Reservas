const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Reserva = sequelize.define("Reserva", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    fechaReserva: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "clientes",
        key: "id",
      },
    },
    paqueteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "paquetes",
        key: "id",
      },
    },
  }, {
    tableName: "reservas",
    timestamps: true,
  });

  return Reserva;
};
