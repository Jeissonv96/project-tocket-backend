const { body, validationResult } = require("express-validator");

// Reglas de validación para crear/actualizar ticket
const reglasTicket = [
  body("ticketNumber")
    .isInt({ min: 1 }).withMessage("El ticketNumber debe ser un número entero positivo"),
  body("titulo")
    .notEmpty().withMessage("El título es obligatorio")
    .isLength({ min: 3 }).withMessage("El título debe tener al menos 3 caracteres"),
  body("descripcion")
    .notEmpty().withMessage("La descripción es obligatoria")
    .isLength({ min: 5 }).withMessage("La descripción debe tener al menos 5 caracteres"),
  body("estado")
    .optional()
    .isIn(["abierto", "en progreso", "cerrado"]).withMessage("Estado no válido"),
];

// Middleware para manejar errores de validación
const validarTicket = (req, res, next) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }
  next();
};

module.exports = { reglasTicket, validarTicket };
