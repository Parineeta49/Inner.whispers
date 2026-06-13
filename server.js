import express from 'express';
import cors from 'cors';

import moodRoutes from './routes/mood.routes.js';

const app = express();

app.use(cors());
app.use(express.json());


// ==========================================================
// ROUTES
// ==========================================================

app.use('/api/moods', moodRoutes);


// ==========================================================
// SERVER
// ==========================================================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});