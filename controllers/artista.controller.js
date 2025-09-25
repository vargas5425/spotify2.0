const Artista = require('../models/artista');
const Genero = require('../models/genero');
const Album = require('../models/album');

//lista de artista (todos) o por genero
exports.list = async (req, res) => {
  const { generoId } = req.query;
  if (generoId) {
    const artistas = await Artista.findAll({
      include: [{ model: Genero, as: 'generos', where: { id: generoId } }]
    });
    return res.json(artistas);
  }
  const list = await Artista.findAll({
    include: [{ model: Genero, as: 'generos' }]
  });
  res.json(list);
};
//artista por id
exports.get = async (req, res) => {
  const a = await Artista.findByPk(req.params.id, {
    include: [
      { model: Genero, as: 'generos' },
      { model: Album, as: 'albums' }
    ]
  });
  res.json(a);
};
//crear artista
exports.create = async (req, res) => {
  const imagen = req.file ? `/uploads/images/${req.file.filename}` : req.body.imagen;
  const artista = await Artista.create({ nombre: req.body.nombre, imagen });

  if (req.body.generos && Array.isArray(req.body.generos)) {
    const generos = await Genero.findAll({ where: { id: req.body.generos } });
    await artista.setGeneros(generos);
  }

  res.status(201).json(await Artista.findByPk(artista.id, { include: [{ model: Genero, as: 'generos' }] }));
};
//actualizar artista
exports.update = async (req, res) => {
  const artista = await Artista.findByPk(req.params.id);
  if (!artista) return res.status(404).json({ message: 'No encontrado' });

  const imagen = req.file ? `/uploads/images/${req.file.filename}` : req.body.imagen || artista.imagen;
  await artista.update({ nombre: req.body.nombre, imagen });

  if (req.body.generos) {
    const generos = await Genero.findAll({ where: { id: req.body.generos } });
    await artista.setGeneros(generos);
  }

  res.json(await Artista.findByPk(artista.id, { include: [{ model: Genero, as: 'generos' }] }));
};
//eliminar artista
exports.remove = async (req, res) => {
  const artista = await Artista.findByPk(req.params.id);
  if (!artista) return res.status(404).json({ message: 'No encontrado' });
  await artista.destroy();
  res.json({ success: true });
};
