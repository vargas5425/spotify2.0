/*const Joi = require('joi');
module.exports = Joi.object({
  nombre: Joi.string().min(1).required(),
  imagen: Joi.string().allow('', null),
  artistaId: Joi.number().required()
});*/

const Joi = require('joi');

const albumSchema = Joi.object({
  nombre: Joi.string().min(1).required(),
  imagen: Joi.string().allow('', null),
  artistaId: Joi.number().required()
});

const albumOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).optional(),
  imagen: Joi.string().allow('', null).optional(),
  artistaId: Joi.number().optional()
});

module.exports = { albumSchema, albumOptionalSchema };

