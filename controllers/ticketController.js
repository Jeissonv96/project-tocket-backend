const Ticket = require("../models/Ticket");

// Crear un nuevo ticket
const crearTicket = async (req, res, next) => {
  try {
    const { ticketNumber, titulo, descripcion } = req.body;

    if (!ticketNumber || !titulo || !descripcion) {
      const error = new Error("Faltan datos obligatorios");
      error.statusCode = 400;
      throw error;
    }

    const nuevoTicket = new Ticket({ ticketNumber, titulo, descripcion });
    await nuevoTicket.save();

    res.status(201).json(nuevoTicket);
  } catch (error) {
    next(error); // 👈 se maneja con el middleware global
  }
};

// Listar todos los tickets
const listarTickets = async (req, res, next) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (error) {
    next(error);
  }
};

// Actualizar un ticket
const actualizarTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // 👈 aplica validaciones
    );

    if (!ticket) {
      const error = new Error("Ticket no encontrado");
      error.statusCode = 404;
      throw error;
    }

    res.json(ticket);
  } catch (error) {
    next(error);
  }
};

// Eliminar un ticket
const eliminarTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);

    if (!ticket) {
      const error = new Error("Ticket no encontrado");
      error.statusCode = 404;
      throw error;
    }

    res.json({ mensaje: "✅ Ticket eliminado" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  crearTicket,
  listarTickets,
  actualizarTicket,
  eliminarTicket,
};

