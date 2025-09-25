const express = require('express');
const router = express.Router();
const albumCtrl = require('../controllers/album.controller');
const getObjectOr404 = require('../middlewares/getObjectOr404');
const Album = require('../models/album');
const multer = require('multer');
const upload = multer({ dest: 'uploads/images/' });
const validate = require('../middlewares/validateMiddleware');
const { albumSchema, albumOptionalSchema } = require('../validator/album.validator');
const isJsonRequestValid = require('../middlewares/isJsonRequestValid');

router.get('/', albumCtrl.list);
router.get('/:id', getObjectOr404(Album), (req, res) => res.json(req.object));

// POST → body obligatorio
router.post(
  '/',
  isJsonRequestValid,
  upload.single('imagen'),
  validate(albumSchema),
  albumCtrl.create
);

// PUT → body opcional
router.put(
  '/:id',
  isJsonRequestValid,
  upload.single('imagen'),
  validate(albumOptionalSchema),
  getObjectOr404(Album),
  albumCtrl.update
);

// DELETE → solo buscar objeto
router.delete('/:id', getObjectOr404(Album), albumCtrl.remove);

module.exports = router;

