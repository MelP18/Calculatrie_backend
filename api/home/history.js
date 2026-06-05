/**
 * @swagger
 * /api/home/history:
 *   get:
 *     summary: Récupérer l'historique des calculs
 *     tags: [Home]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des calculs
 *       404:
 *         description: Aucune donnée
 *       401:
 *         description: Non authentifié
 */


const authenticateToken = require('../../middleware/auth.middleware');
const CalculationModel = require('../../models/calculation.model');

module.exports = [
  authenticateToken,
  async function handler(req, res) {
    try {
      const calculations = await CalculationModel.find({ id_calculation: req.user._id });

      if (!calculations || calculations.length === 0) {
        return res.status(404).json({ message: 'Aucune donnée trouvée' });
      }

      res.status(200).json(calculations);
    } catch (error) {
      console.error('GET /api/home/history error:', error);
      res.status(500).json({ message: error.message });
    }
  },
];
