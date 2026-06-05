require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const connectDB = require('./config/database');

const app = express();

/* ========================
   CORS
======================== */
const corsOptions = {
  origin: 'https://calculatricemelp.netlify.app',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,
};

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));



/* ========================
   Middlewares
======================== */
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Documentation API
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Route racine avec lien vers la doc
app.get('/', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.send(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <title>Calculatrice API</title>
      <style>
        body { font-family: sans-serif; display: flex; flex-direction: column;
               align-items: center; justify-content: center; height: 100vh;
               margin: 0; background: #d9d3d3; }
        h1   { color: #333; }
        p    { color: #666; }
        a    { display: inline-block; margin-top: 20px; padding: 12px 28px;
               background: #5750d4; color: white; border-radius: 8px;
               text-decoration: none; font-size: 16px; }
        a:hover { background: #544bbf; }
      </style>
    </head>
    <body>
      <h1>Calculatrice API</h1>
      <p>Version 1.0.0 — Status : running</p>
      <a href="${baseUrl}/api-docs">Voir la documentation</a>
    </body>
    </html>
  `);
});

/* ========================
   Connexion MongoDB
======================== */
// connectDB();
connectDB().catch(err => {
  console.error('❌ Erreur MongoDB :', err.message);
  process.exit(1);
});

/* ========================
   Routes
======================== */
const upload = require('./storage');

// Auth
app.post('/api/auth/signup', upload.single('avatar'), require('./api/auth/signup'));
app.post('/api/auth/signin', require('./api/auth/signin'));
app.post('/api/auth/verify-code', require('./api/auth/verify-code'));

// Home (protégées)
app.get('/api/home/profile', require('./api/home/profile'));
app.post('/api/home/calculation', require('./api/home/calculation'));
app.get('/api/home/history', require('./api/home/history'));

// Liste des routes disponibles
app.get('/api/routes', require('./api/routes'));

/* ========================
   Gestion globale des erreurs
======================== */
app.use((err, req, res, next) => {
  console.error('🔥 ERREUR GLOBALE :', err);
  res.status(500).json({ ok: false, error: err.message });
});

/* ========================
   Démarrage
======================== */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});

module.exports = app;
