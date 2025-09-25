const express = require('express');
const router = express.Router();
const cancionCtrl = require('../controllers/cancion.controller');
const multer = require('multer');
const upload = multer({ dest: 'uploads/mp3/' });
const validate = require('../middlewares/validateMiddleware');
const { cancionSchema, cancionOptionalSchema } = require('../validator/cancion.validator');
const parseArtistas = require('../middlewares/parseGeneros'); // reutiliza parser para lista de ids (artistas)
const isJsonRequestValid = require('../middlewares/isJsonRequestValid');
const getObjectOr404 = require('../middlewares/getObjectOr404');
const Cancion = require('../models/cancion');

router.get('/', cancionCtrl.list);
router.get('/:id', getObjectOr404(Cancion), (req, res) => res.json(req.object));

// POST → body obligatorio
router.post(
  '/',
  isJsonRequestValid,
  upload.single('archivo'),
  parseArtistas('artistas'),
  validate(cancionSchema),
  cancionCtrl.create
);

// PUT → body opcional
router.put(
  '/:id',
  isJsonRequestValid,
  upload.single('archivo'),
  parseArtistas('artistas'),
  validate(cancionOptionalSchema),
  getObjectOr404(Cancion),
  cancionCtrl.update
);

// DELETE → solo buscar objeto
router.delete('/:id', getObjectOr404(Cancion), cancionCtrl.remove);

module.exports = router;

