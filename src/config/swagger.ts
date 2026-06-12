import swaggerJSDoc from 'swagger-jsdoc';
import { swaggerPaths } from '../docs/swaggerDef';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mini Task Manager API Docs',
      version: '1.0.0',
      description: 'Dokumentasi API untuk mengelola task dan melacak audit log perubahannya.',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development Server',
      },
    ],
    paths: swaggerPaths,
  },
  apis: [],
};

export const swaggerSpec = swaggerJSDoc(options);