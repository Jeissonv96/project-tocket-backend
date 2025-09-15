/*const express = require("express");
const router = express.Router();
const { 
  crearTicket, 
  listarTickets, 
  actualizarTicket, 
  eliminarTicket 
} = require("../controllers/ticketController");

// Rutas de tickets
router.post("/", crearTicket);
router.get("/", listarTickets);
router.put("/:id", actualizarTicket);   // 👈 editar ticket
router.delete("/:id", eliminarTicket);  // 👈 eliminar ticket

module.exports = router;*/

const express = require("express");
const router = express.Router();
const { 
  crearTicket, 
  listarTickets, 
  actualizarTicket, 
  eliminarTicket 
} = require("../controllers/ticketController");

const { reglasTicket, validarTicket } = require("../middlewares/validarTicket");

// Rutas de tickets
router.post("/", reglasTicket, validarTicket, crearTicket);
router.get("/", listarTickets);
router.put("/:id", reglasTicket, validarTicket, actualizarTicket);
router.delete("/:id", eliminarTicket);

module.exports = router;

