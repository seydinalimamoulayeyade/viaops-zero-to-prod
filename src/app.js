import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'ViaOps — zero to prod API', version: '1.0.0' });
});

// Route de santé (utilisee par Kubernetes pour les probes)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'viaops-zero-to-prod' });
});

export default app;
