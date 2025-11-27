require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./models");

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta base para probar
app.get("/api", (req, res) => {
  res.json({ message: "API funcionando correctamente " });
});

const routes = require("./routes/index");
app.use("/api", routes);


// Sincronizar Base de Datos
db.sequelize
  .authenticate()
  .then(() => console.log(" Conectado a la BD correctamente"))
  .catch((err) => console.error("❌ Error al conectar a la BD:", err));

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
