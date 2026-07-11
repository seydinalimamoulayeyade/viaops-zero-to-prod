import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`viaops-zero-to-prod API en ecoute sur le port ${PORT}`);
});
