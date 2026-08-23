const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Calculatrice Backend API',
      version: '1.0.0',
      description: 'API du backend CalMelp (auth + historique de calculs).'
    },
    servers: [
      { url: process.env.API_BASE_URL || `http://localhost:${process.env.PORT || 3000}/api` }
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      },
      schemas: {
        errorMessage: {
          type: 'object',
          properties: { message: { type: 'string' } }
        },
        user: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            username: { type: 'string' },
            email: { type: 'string' },
            avatar: { type: 'string' },
            iat: { type: 'integer' },
            exp: { type: 'integer' }
          }
        },
        calculation: {
          type: 'object',
          properties: {
            id_calculation: { type: 'string' },
            calculation: { type: 'string' },
            date: { type: 'string' },
            hours: { type: 'string' }
          }
        }
      }
    }
  },
  apis: ['./routes/*.routes.js']
};

module.exports = swaggerJsdoc(options);
