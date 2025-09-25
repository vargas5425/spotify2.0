const express = require('express');
const router = express.Router();
const generoCtrl = require('../controllers/genero.controller');
const multer = require('multer');
const upload = multer({ dest: 'uploads/images/' });
const validate = require('../middlewares/validateMiddleware');
const { generoSchema, generoOptionalSchema } = require('../validator/genero.validator');
const isJsonRequestValid = require('../middlewares/isJsonRequestValid');
const getObjectOr404 = require('../middlewares/getObjectOr404');
const Genero = require('../models/genero');

router.get('/', generoCtrl.list);
router.get('/:id', getObjectOr404(Genero), (req, res) => res.json(req.object));

// POST → body obligatorio
router.post(
  '/',
  isJsonRequestValid,
  upload.single('imagen'),
  validate(generoSchema),
  generoCtrl.create
);

// PUT → body opcional
router.put(
  '/:id',
  isJsonRequestValid,
  upload.single('imagen'),
  validate(generoOptionalSchema),
  getObjectOr404(Genero),
  generoCtrl.update
);

// DELETE → solo buscar objeto
router.delete('/:id', getObjectOr404(Genero), generoCtrl.remove);

module.exports = router;

