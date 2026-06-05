/**
 * @swagger
 * /api/home/calculation:
 *   post:
 *     summary: Enregistrer un calcul
 *     tags: [Home]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [calculation, date, hours]
 *             properties:
 *               calculation:
 *                 type: string
 *                 example: "12 + 8 = 20"
 *               date:
 *                 type: string
 *                 example: "2026-06-05"
 *               hours:
 *                 type: string
 *                 example: "14:30"
 *     responses:
 *       201:
 *         description: Calcul ajouté
 *       401:
 *         description: Non authentifié
 */


const authenticateToken = require('../../middleware/auth.middleware');
const CalculationModel = require('../../models/calculation.model');

module.exports = [
  authenticateToken,
  async function handler(req, res) {
    try {
      const { calculation, date, hours } = req.body;

      if (!calculation || !date || !hours) {
        return res.status(400).json({ message: 'Tous les champs sont requis' });
      }

      const newCalculation = await new CalculationModel({
        id_calculation: req.user._id,
        calculation,
        date,
        hours,
      }).save();

      res.status(201).json({ message: 'Calcul ajouté ✅', calculation: newCalculation });
    } catch (error) {
      console.error('POST /api/home/calculation error:', error);
      res.status(500).json({ message: error.message });
    }
  },
];
