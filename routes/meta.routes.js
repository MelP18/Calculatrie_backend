const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../config/swagger');

const router = express.Router();

router.get('/', (req, res) => res.redirect('/api/docs'));

/**
 * @openapi
 * /base-api:
 *   get:
 *     summary: Health check
 *     tags: [Meta]
 *     responses:
 *       200: { description: API en ligne }
 */
router.get('/base-api', require('../api/base-api'));

/**
 * @openapi
 * /openapi.json:
 *   get:
 *     summary: Spécification OpenAPI brute
 *     tags: [Meta]
 *     responses:
 *       200: { description: Document OpenAPI }
 */
router.get('/openapi.json', (req, res) => {
  res.status(200).json(swaggerSpec);
});

/**
 * @openapi
 * /routes:
 *   get:
 *     summary: Liste des routes disponibles
 *     tags: [Meta]
 *     responses:
 *       200: { description: Liste des routes }
 */
router.get('/routes', (req, res) => {
  const routes = Object.entries(swaggerSpec.paths || {}).flatMap(([path, methods]) =>
    Object.keys(methods).map((method) => ({
      method: method.toUpperCase(),
      path: `/api${path}`
    }))
  );
  res.status(200).json(routes);
});

router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = router;
