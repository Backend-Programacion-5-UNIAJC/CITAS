import 'dotenv/config';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swagger, swaggerCitas, swaggerAcademia } from './docs/swagger';
import authRoutes from './routes/auth.routes';
import authCitaRoutes from './routes/auth-cita.routes';
import courseRoutes from './routes/course.routes';
import instructorRoutes from './routes/instructor.routes';
import pacienteRoutes from './routes/paciente.routes';
import doctorRoutes from './routes/doctor.routes';
import especialidadRoutes from './routes/especialidad.routes';
import citaRoutes from './routes/cita.routes';
import { NotFoundMiddleware, errorMiddleware } from './middleware/error.middleware';

const app = express();
app.use(express.json());
app.get('/health', (_req, res) => { res.json({ status: 'ok' }); });
app.get('/version', (_req, res) => { res.json({ version: '2.0.0' }); });
// Las paginas especificas van antes de /api-docs para que no las capture la ruta general.
// serveFiles genera un inicializador independiente para cada documento.
app.get('/api-docs/citas.json', (_req, res) => { res.json(swaggerCitas); });
app.get('/api-docs/academia.json', (_req, res) => { res.json(swaggerAcademia); });
app.use('/api-docs/citas', swaggerUi.serveFiles(swaggerCitas), swaggerUi.setup(swaggerCitas, {
  customSiteTitle: 'CITAS — Documentacion'
}));
app.use('/api-docs/academia', swaggerUi.serveFiles(swaggerAcademia), swaggerUi.setup(swaggerAcademia, {
  customSiteTitle: 'Academia — Documentacion'
}));
app.use('/api-docs', swaggerUi.serveFiles(swagger), swaggerUi.setup(swagger));
app.get('/api-docs.json', (_req, res) => { res.json(swagger); });
app.use('/auth', authRoutes);
app.use('/auth-citas', authCitaRoutes);
app.use('/courses', courseRoutes);
app.use('/instructors', instructorRoutes);
app.use('/pacientes', pacienteRoutes);
app.use('/doctores', doctorRoutes);
app.use('/especialidades', especialidadRoutes);
app.use('/citas', citaRoutes);
app.use(NotFoundMiddleware);
app.use(errorMiddleware);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
