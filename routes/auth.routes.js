const express = require('express');
const router = express.Router();

/**
 * @openapi
 * /auth/signup:
 *   post:
 *     summary: Créer un compte
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, email, password]
 *             properties:
 *               username: { type: string }
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       201:
 *         description: Compte créé, code de vérification envoyé par e-mail
 *         content: { text/plain: {} }
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/errorMessage' }
 */
router.post('/signup', require('../api/auth/signup'));

/**
 * @openapi
 * /auth/signin:
 *   post:
 *     summary: Se connecter
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Jeton JWT
 *         content: { text/plain: { schema: { type: string } } }
 *       400:
 *         description: Identifiants invalides / compte non activé
 *         content: { text/plain: {} }
 */
router.post('/signin', require('../api/auth/signin'));

/**
 * @openapi
 * /auth/verify-code:
 *   post:
 *     summary: Activer le compte avec le code reçu par e-mail
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, code]
 *             properties:
 *               email: { type: string }
 *               code: { type: string }
 *     responses:
 *       200:
 *         description: Compte activé
 *         content: { text/plain: {} }
 *       400:
 *         description: Code erroné
 *         content: { text/plain: {} }
 */
router.post('/verify-code', require('../api/auth/verify-code'));

/**
 * @openapi
 * /auth/forgot-password:
 *   post:
 *     summary: Demander un code de réinitialisation de mot de passe
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string }
 *     responses:
 *       200:
 *         description: Code envoyé par e-mail
 *         content: { text/plain: {} }
 *       400:
 *         description: E-mail inconnu
 *         content: { text/plain: {} }
 */
router.post('/forgot-password', require('../api/auth/forgot-password'));

/**
 * @openapi
 * /auth/reset-password:
 *   post:
 *     summary: Réinitialiser le mot de passe avec le code reçu
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, code, password]
 *             properties:
 *               email: { type: string }
 *               code: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Mot de passe réinitialisé
 *         content: { text/plain: {} }
 *       400:
 *         description: Code erroné / e-mail inconnu
 *         content: { text/plain: {} }
 */
router.post('/reset-password', require('../api/auth/reset-password'));

module.exports = router;
