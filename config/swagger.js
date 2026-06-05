const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Calculatrice API',
      version: '1.0.0',
      description: 'Documentation de l\'API Backend Calculatrice',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur local',
      },
      {
        url: 'https://calculatrie-backend.onrender.com',
        description: 'Serveur Render (production)',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./api/**/*.js'], // lit les commentaires JSDoc dans tes fichiers
};

module.exports = swaggerJsdoc(options);