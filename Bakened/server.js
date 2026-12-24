import 'dotenv/config';

if (!process.env.JWT_SECRET) {
  console.error('FATAL ERROR: JWT_SECRET environment variable is not defined.');
  process.exit(1);
}

import connectDB from './config/database.js';
import { server } from './app.js';

await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`ImpactHub API running on ${PORT}`));
