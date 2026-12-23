import 'dotenv/config';
import connectDB from './config/database.js';
import { server } from './app.js';

await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`ImpactHub API running on ${PORT}`));
