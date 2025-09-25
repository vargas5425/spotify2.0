/*const Joi = require('joi');
module.exports = Joi.object({
  nombre: Joi.string().min(1).required(),
  imagen: Joi.string().allow('', null),
  generos: Joi.alternatives().try(Joi.array().items(Joi.number()), Joi.string()).required()
});*/
const Joi = require('joi');

const artistaSchema = Joi.object({
  nombre: Joi.string().min(1).required(),
  imagen: Joi.string().allow('', null),
  generos: Joi.alternatives().try(Joi.array().items(Joi.number()), Joi.string()).required()
});

const artistaOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).optional(),
  imagen: Joi.string().allow('', null).optional(),
  generos: Joi.alternatives().try(Joi.array().items(Joi.number()), Joi.string()).optional()
});

module.exports = { artistaSchema, artistaOptionalSchema };

