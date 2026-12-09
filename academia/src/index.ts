import 'dotenv/config';
import { app } from './app';

for (const name of ['DATABASE_URL', 'JWT_SECRET']) {
  if (!process.env[name]) { console.error(`Falta la variable de entorno ${name}`); process.exit(1); }
}
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
