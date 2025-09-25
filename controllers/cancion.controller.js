const Cancion = require('../models/cancion');
const Album = require('../models/album');
const Artista = require('../models/artista');
//lista de cancion (todos) o por album
exports.list = async (req, res) => {
  try {
    const { albumId } = req.query;
    const where = {};
    if (albumId) where.AlbumId = albumId;

    const list = await Cancion.findAll({
      where,
      include: [
        { model: Album, as: 'album' },
        { model: Artista, as: 'artistas' }
      ]
    });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//cancion por id
exports.get = async (req, res) => {
  try {
    const c = await Cancion.findByPk(req.params.id, {
      include: [
        { model: Album, as: 'album' },
        { model: Artista, as: 'artistas' } 
      ]
    });
    if (!c) return res.status(404).json({ message: 'No encontrado' });
    res.json(c);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//crear cancion
exports.create = async (req, res) => { 
  try {
    const archivo = req.file ? `/uploads/mp3/${req.file.filename}` : req.body.archivo;

    const cancion = await Cancion.create({ 
      nombre: req.body.nombre, 
      archivo, 
      AlbumId: req.body.albumId 
    });

    if (req.body.artistas) {
      const lista = Array.isArray(req.body.artistas)
        ? req.body.artistas
        : (typeof req.body.artistas === 'string' ? req.body.artistas.split(',') : []);
      
      const artistas = await Artista.findAll({ where: { id: lista.map(Number) } });
      if (cancion.setArtistas) {
        await cancion.setArtistas(artistas); 
      }
    }

    // Traer la canción completa con artistas y álbum
    const nuevaCancion = await Cancion.findByPk(cancion.id, {
      include: [
        { model: Album, as: 'album' },
        { model: Artista, as: 'artistas' }
      ]
    });

    res.status(201).json(nuevaCancion);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

//actualizar cancion
exports.update = async (req, res) => {
  try {
    const cancion = await Cancion.findByPk(req.params.id);
    if (!cancion) return res.status(404).json({ message: 'No encontrado' });

    const archivo = req.file 
      ? `/uploads/mp3/${req.file.filename}` 
      : req.body.archivo || cancion.archivo;

    await cancion.update({ 
      nombre: req.body.nombre, 
      archivo, 
      AlbumId: req.body.albumId 
    });

    const actualizada = await Cancion.findByPk(cancion.id, {
      include: [
        { model: Album, as: 'album' },
        { model: Artista, as: 'artistas' } 
      ]
    });

    res.json(actualizada);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//eliminar cancion
exports.remove = async (req, res) => {
  try {
    const cancion = await Cancion.findByPk(req.params.id);
    if (!cancion) return res.status(404).json({ message: 'No encontrado' });
    
    await cancion.destroy();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

