// Convierte un campo generos que puede venir como "1,2" o [1,2] a array de ints
module.exports = (field='generos') => (req, res, next) => {
  if (!req.body) return next();
  const val = req.body[field];
  if (!val) return next();
  if (Array.isArray(val)) {
    req.body[field] = val.map(Number);
    return next();
  }
  if (typeof val === 'string') {
    req.body[field] = val.split(',').map(s => Number(s)).filter(Boolean);
  }
  next();
};
