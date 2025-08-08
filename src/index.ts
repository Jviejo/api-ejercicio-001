
import express from 'express';
import cors from 'cors';
import { sumRouter } from './routes/sum';

const app = express();
const PORT = process.env.PORT || 3002;
/**
 * @file index.ts
 * @description
 * Punto de entrada principal para la API de suma construida con Express y TypeScript.
 * 
 * Características principales:
 * - Configura y exporta la aplicación Express.
 * - Habilita CORS y el parseo de JSON.
 * - Define rutas para la suma de números (GET y POST en /api/sum).
 * - Incluye un endpoint de health check en /health.
 * - Maneja errores globales y rutas no encontradas (404).
 * - Inicia el servidor solo si el archivo es ejecutado directamente.
 * 
 * @module index
 */

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', sumRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API is running' });
});

// Error handling middleware
app.use((err: Error,
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Only start the server if this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;
