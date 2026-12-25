// Must stay first: it loads .env before the other files read it.
import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

// The server keeps running without a database so /api/health can report it.
connectDatabase().catch((error) => {
  console.error(`Database connection failed: ${error.message}`);
  console.error('Check MONGO_URI in server/.env, then restart the server.');
});
