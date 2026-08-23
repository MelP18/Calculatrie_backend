require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const connectDB = require('./config/database');

const app = express();

/* CORS */
const corsOptions = {
  origin: 'https://calculatricemelp.netlify.app',
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
  credentials: false
};
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

/* Middlewares Express */
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// log toutes les requêtes
app.use((req, res, next) => {
  console.log(`⚡ ${req.method} ${req.url}`);
  next();
});

/* Routes */
app.use('/api', require('./routes'));

/* Route test MongoDB */
app.get('/test-db', async (req, res) => {
  try {
    console.log("⏳ Tentative connexion MongoDB...");
    const conn = await connectDB();
    console.log("✅ Connexion réussie :", conn.connection.host);
    res.json({ ok: true, message: "MongoDB connecté", host: conn.connection.host });
  } catch (err) {
    console.error("💥 ERREUR CONNEXION MONGO :", err);
    res.status(500).json({ ok: false, error: err.message, stack: err.stack });
  }
});


if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📚 Documentation Swagger : http://localhost:${PORT}/api/docs`);
    console.log(`🧪 Test MongoDB : http://localhost:${PORT}/test-db`);
  });
}

// gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error("🔥 ERREUR GLOBALE :", err);
  res.status(500).json({ ok: false, error: err.message, stack: err.stack });
});

function printRoutes(stack, prefix = "") {
  stack.forEach((layer) => {
    if (layer.route) {
      const path = prefix + layer.route.path;
      const methods = Object.keys(layer.route.methods)
        .join(", ")
        .toUpperCase();
      console.log(`${methods}  ${path}`);
    } else if (layer.name === "router" && layer.handle.stack) {
      printRoutes(layer.handle.stack, prefix + (layer.regexp.source
        .replace("\\/?(?=\\/|$)", "")
        .replace("^\\", "")
        .replace("\\/?$", "")
      ));
    }
  });
}

setTimeout(() => {
  console.log("📌 ROUTES ENREGISTRÉES :");
  printRoutes(app._router.stack);
}, 1000);



module.exports = app;
