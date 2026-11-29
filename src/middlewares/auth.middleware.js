const adminAuthMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token || token !== 'Bearer admin-secret-token') {
    return res.status(401).json({
      error: 'Unauthorized: необхідний токен адміністратора',
    });
  }
  next();
};

module.exports = { adminAuthMiddleware };
