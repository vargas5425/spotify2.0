/*const Joi = require('joi');
module.exports = Joi.object({
  nombre: Joi.string().min(1).required(),
  imagen: Joi.string().allow('', null)
});*/
const Joi = require('joi');

const generoSchema = Joi.object({
  nombre: Joi.string().min(1).required(),
  imagen: Joi.string().allow('', null)
});

const generoOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).optional(),
  imagen: Joi.string().allow('', null).optional()
});

module.exports = { generoSchema, generoOptionalSchema };
