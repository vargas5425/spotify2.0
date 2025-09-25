const express = require('express');
const router = express.Router();
const artistaCtrl = require('../controllers/artista.controller');
const multer = require('multer');
const upload = multer({ dest: 'uploads/images/' });
const validate = require('../middlewares/validateMiddleware');
const { artistaSchema, artistaOptionalSchema } = require('../validator/artista.validator');
const parseGeneros = require('../middlewares/parseGeneros');
const isJsonRequestValid = require('../middlewares/isJsonRequestValid');
const getObjectOr404 = require('../middlewares/getObjectOr404');
const Artista = require('../models/artista');

router.get('/', artistaCtrl.list);
router.get('/:id', getObjectOr404(Artista), (req, res) => res.json(req.object));

// POST → body obligatorio
router.post(
  '/',
  isJsonRequestValid,
  upload.single('imagen'),
  parseGeneros('generos'),
  validate(artistaSchema),
  artistaCtrl.create
);

// PUT → body opcional
router.put(
  '/:id',
  isJsonRequestValid,
  upload.single('imagen'),
  parseGeneros('generos'),
  validate(artistaOptionalSchema),
  getObjectOr404(Artista),
  artistaCtrl.update
);

// DELETE → solo buscar objeto
router.delete('/:id', getObjectOr404(Artista), artistaCtrl.remove);

module.exports = router;

