const Genero = require('../models/genero');
const Artista = require('../models/artista');
//lista de genero (todos)
exports.list = async (req, res) => {
  const list = await Genero.findAll({
    include: [{ model: Artista, as: 'artistas' }] 
  });
  res.json(list);
};
//genero por id
exports.get = async (req, res) => {
  const g = await Genero.findByPk(req.params.id, {
    include: [{ model: Artista, as: 'artistas' }]
  });
  res.json(g);
};
//crear genero
exports.create = async (req, res) => {
  const { nombre } = req.body;
  const imagen = req.file ? `/uploads/images/${req.file.filename}` : req.body.imagen;
  const genero = await Genero.create({ nombre, imagen });
  res.status(201).json(genero);
};
//actualizar genero
exports.update = async (req, res) => {
  const genero = await Genero.findByPk(req.params.id);
  if (!genero) return res.status(404).json({ message: 'No encontrado' });

  const imagen = req.file ? `/uploads/images/${req.file.filename}` : req.body.imagen || genero.imagen;
  await genero.update({ nombre: req.body.nombre, imagen });
  res.json(genero);
};
//eliminar genero
exports.remove = async (req, res) => {
  const genero = await Genero.findByPk(req.params.id);
  if (!genero) return res.status(404).json({ message: 'No encontrado' });
  await genero.destroy();
  res.json({ success: true });
};
