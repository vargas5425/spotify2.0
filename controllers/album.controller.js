const Album = require('../models/album');
const Artista = require('../models/artista');
const Cancion = require('../models/cancion');
//lista de album (todos)
exports.list = async (req, res) => {
  const { artistaId } = req.query;
  const where = {};
  if (artistaId) where.ArtistaId = artistaId;

  const list = await Album.findAll({
    where,
    include: [
      { model: Artista, as: 'artista' },
      { model: Cancion, as: 'canciones' }
    ]
  });
  res.json(list);
};
//album por id
exports.get = async (req, res) => {
  const album = await Album.findByPk(req.params.id, {
    include: [
      { model: Cancion, as: 'canciones' },
      { model: Artista, as: 'artista' }
    ]
  });
  res.json(album);
};
//crear album
exports.create = async (req, res) => {
  const imagen = req.file ? `/uploads/images/${req.file.filename}` : req.body.imagen;
  const album = await Album.create({ nombre: req.body.nombre, imagen, ArtistaId: req.body.artistaId });

  res.status(201).json(await Album.findByPk(album.id, {
    include: [
      { model: Artista, as: 'artista' },
      { model: Cancion, as: 'canciones' }
    ]
  }));
};
//actualizar album
exports.update = async (req, res) => {
  const album = await Album.findByPk(req.params.id);
  if (!album) return res.status(404).json({ message: 'No encontrado' });

  const imagen = req.file ? `/uploads/images/${req.file.filename}` : req.body.imagen || album.imagen;
  await album.update({ nombre: req.body.nombre, imagen, ArtistaId: req.body.artistaId });

  res.json(await Album.findByPk(album.id, {
    include: [
      { model: Artista, as: 'artista' },
      { model: Cancion, as: 'canciones' }
    ]
  }));
};
//eliminar album y sus canciones
exports.remove = async (req, res) => {
  const album = await Album.findByPk(req.params.id);
  if (!album) return res.status(404).json({ message: 'No encontrado' });

  await Cancion.destroy({ where: { AlbumId: album.id } });
  await album.destroy();
  res.json({ success: true });
};
