const express = require('express');
const router = express.Router();

/**
 * @openapi
 * /home:
 *   get:
 *     summary: Récupérer l'utilisateur connecté
 *     tags: [Home]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Utilisateur connecté
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/user' }
 *       401:
 *         description: Non autorisé
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 */
router.get('/', require('../api/home/index'));

/**
 * @openapi
 * /home/profile:
 *   get:
 *     summary: Récupérer le profil de l'utilisateur connecté
 *     tags: [Home]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Profil utilisateur
 *         content: { application/json: {} }
 *       401:
 *         description: Non autorisé
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 */
router.get('/profile', require('../api/home/profile'));

/**
 * @openapi
 * /home/calculation:
 *   post:
 *     summary: Enregistrer un calcul pour l'utilisateur connecté
 *     tags: [Home]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [calculation, date, hours]
 *             properties:
 *               calculation: { type: string }
 *               date: { type: string }
 *               hours: { type: string }
 *     responses:
 *       201:
 *         description: Calcul ajouté
 *         content: { application/json: {} }
 *       400:
 *         description: Champs manquants
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 *       401:
 *         description: Non autorisé
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 */
router.post('/calculation', require('../api/home/calculation'));

/**
 * @openapi
 * /home/history:
 *   get:
 *     summary: Historique des calculs de l'utilisateur connecté
 *     tags: [Home]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Liste des calculs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/calculation' }
 *       401:
 *         description: Non autorisé
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 *       404:
 *         description: Aucune donnée trouvée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 */
router.get('/history', require('../api/home/history'));

module.exports = router;
