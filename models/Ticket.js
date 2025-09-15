// Aquí crearemos el modelo de Ticket cuando usemos base de datos
/*const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
}, {
  timestamps: true // Guarda fecha de creación y actualización
});

module.exports = mongoose.model("Ticket", ticketSchema);*/

const mongoose = require("mongoose");

// Esquema del Ticket
const TicketSchema = new mongoose.Schema({
  ticketNumber: {
    type: Number,
    required: true,
    unique: true // 👈 evita duplicados a nivel de índice
  },
  titulo: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    required: true,
    trim: true
  },
  estado: {
    type: String,
    enum: ["abierto", "en progreso", "cerrado"],
    default: "abierto"
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
});

// Manejo de error por duplicados
TicketSchema.post("save", function (error, doc, next) {
  if (error.name === "MongoServerError" && error.code === 11000) {
    next(new Error("⚠️ Ya existe un ticket con ese número."));
  } else {
    next(error);
  }
});

// Exportar el modelo
module.exports = mongoose.model("Ticket", TicketSchema);



