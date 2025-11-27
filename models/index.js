const Sequelize = require("sequelize");
const sequelize = require("../config/db");
const db = {};

const Rol = require("./Rol");
const Usuario = require("./Usuario");
const PaqueteTuristico = require("./PaqueteTuristico");
const Cliente = require("./Cliente");
const Reserva = require("./Reserva");

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Rol 1 - N Usuarios
Rol.hasMany(Usuario, { foreignKey: "rolId" });
Usuario.belongsTo(Rol, { foreignKey: "rolId" });

// Cliente 1 - N Reservas
Cliente.hasMany(Reserva, { foreignKey: "clienteId" });
Reserva.belongsTo(Cliente, { foreignKey: "clienteId" });

// Paquete 1 - N Reservas
PaqueteTuristico.hasMany(Reserva, { foreignKey: "paqueteId" });
Reserva.belongsTo(PaqueteTuristico, { foreignKey: "paqueteId" });

module.exports = {
    db, Rol,
    Usuario,
    PaqueteTuristico,
    Cliente,
    Reserva
};
