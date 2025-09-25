/*const Joi = require('joi');
module.exports = Joi.object({
  nombre: Joi.string().min(1).required(),
  archivo: Joi.string().allow('', null),
  albumId: Joi.number().required(),
  artistas: Joi.alternatives().try(Joi.array().items(Joi.number()), Joi.string()).optional()
});*/
const Joi = require('joi');

const cancionSchema = Joi.object({
  nombre: Joi.string().min(1).required(),
  archivo: Joi.string().allow('', null),
  albumId: Joi.number().required(),
  artistas: Joi.alternatives().try(Joi.array().items(Joi.number()), Joi.string()).optional()
});

const cancionOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).optional(),
  archivo: Joi.string().allow('', null).optional(),
  albumId: Joi.number().optional(),
  artistas: Joi.alternatives().try(Joi.array().items(Joi.number()), Joi.string()).optional()
});

module.exports = { cancionSchema, cancionOptionalSchema };
