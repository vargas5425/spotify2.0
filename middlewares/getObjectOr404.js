// middlewares/getObjectOr404.js
module.exports = (model) => async (req, res, next) => {
  try {
    const obj = await model.findByPk(req.params.id);
    if (!obj) return res.status(404).json({ message: 'No encontrado' });
    req.object = obj;
    next();
  } catch (err) {
    next(err);
  }
};
