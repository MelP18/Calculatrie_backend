const authMiddleware = require('../../middleware/auth.middleware');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Méthode non autorisée' });
  }

  const user = authMiddleware(req);
  if (!user) return res.status(401).json({ message: 'Non autorisé' });

  res.status(200).json(user);
};
