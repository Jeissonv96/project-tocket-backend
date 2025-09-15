/*const express = require("express");
const conectarDB = require("./config/db");

const app = express();
const PORT = 3000;

// Conectar a la base de datos
conectarDB();

// Middleware para manejar JSON
app.use(express.json());

// Ruta simple de prueba
app.get("/", (req, res) => {
  res.send("🚀 Bienvenido al sistema de tickets con MongoDB!");
});

// Importar rutas
const ticketRoutes = require("./routes/tickets");
app.use("/tickets", ticketRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
*/

const express = require("express");
const conectarDB = require("./config/db");

const app = express();
const PORT = 3000;

// Conectar a la base de datos
conectarDB();

// Ruta simple de prueba
app.get("/", (req, res) => {
  res.send("🚀 Bienvenido al sistema de tickets con MongoDB!");
});

// Middleware para manejar JSON
app.use(express.json());

// Rutas
const ticketRoutes = require("./routes/tickets");
app.use("/tickets", ticketRoutes);

// Importar middleware de errores
const errorHandler = require("./middlewares/errorHandler");

// Rutas de tickets
app.use("/tickets", ticketRoutes);

// Middleware global de errores (debe ir al final 👇)
app.use(errorHandler);
// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
