module.exports = (req, res, next) => {
  if (req.is('application/json') || req.method === 'GET' || req.headers['content-type']?.includes('multipart/form-data')) {
    next();
  } else {
    res.status(400).json({ message: 'Se esperaba JSON o multipart/form-data' });
  }
};
