/**
 * @swagger
 * /api/home/profile:
 *   get:
 *     summary: Récupérer le profil de l'utilisateur connecté
 *     tags: [Home]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Données du profil
 *       401:
 *         description: Non authentifié
 */


const authenticateToken = require('../../middleware/auth.middleware');

module.exports = [
  authenticateToken,
  async function handler(req, res) {
    try {
      const user = req.user;
      const avatarUrl = `/avatars/${user.avatar}`;
      res.status(200).json({ user, avatarUrl });
    } catch (err) {
      console.error('GET /api/home/profile error:', err);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },
];
