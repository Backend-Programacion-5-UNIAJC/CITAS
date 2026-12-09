# CITAS — API de citas médicas

API para gestionar pacientes, doctores, especialidades y citas médicas.

**Problema que resuelve:** evita conflictos de agenda y controla quién puede consultar, crear o modificar información según su rol y propietario.

- Repositorio: https://github.com/Backend-Programacion-5-UNIAJC/CITAS
- URL pública: - URL pública: https://citas-medicas-api-lgqj.onrender.com
- Swagger citas: https://citas-medicas-api-lgqj.onrender.com/api-docs/citas/
- Health: https://citas-medicas-api-lgqj.onrender.com/health
- Frontend: carpeta [frontend](frontend)

| Integrante | GitHub | Qué hizo |
|---|---|---|
| Karen Caicedo | @kalet17 | Módulo de citas, seguridad, frontend  |
| Yoseph Orozco | usuario del equipo | Integración,Swagger, revisión y módulo académico |Documentacion

## Tecnologías

Node.js 22, TypeScript, Express, Prisma, PostgreSQL, JWT, bcrypt, Zod, Swagger, Jest, Supertest, Helmet, CORS, Docker y GitHub Actions.

## Encenderlo desde cero

```bash
git clone https://github.com/Backend-Programacion-5-UNIAJC/CITAS.git
cd CITAS/academia
npm install
cp .env.example .env
docker compose up -d postgres
npx prisma migrate deploy
npx prisma generate
npm run seed
npm run seed:citas
npm run dev
```

La API queda en `http://localhost:3000`.

Para levantar base y API dentro de Docker:

```bash
docker compose up --build -d
```

## Swagger

- Citas: `http://localhost:3000/api-docs/citas/`
- Academia: `http://localhost:3000/api-docs/academia/`
- Completo: `http://localhost:3000/api-docs/`

Para una ruta protegida, ejecute `POST /auth-citas/login`, copie el token, pulse **Authorize** y luego ejecute `GET /auth-citas/me`.

## Variables de entorno

| Variable | Uso |
|---|---|
| `DATABASE_URL` | Conexión a PostgreSQL |
| `JWT_SECRET` | Firma de tokens |
| `PORT` | Puerto de la API |
| `NODE_ENV` | Entorno de ejecución |
| `CORS_ORIGIN` | Direcciones web autorizadas |
| `SEED_CITAS_PASSWORD` | Clave de usuarios de prueba |

No se sube `.env` al repositorio.

## Usuarios de prueba

Contraseña: `Clave123*`.

| Correo | Rol |
|---|---|
| `admin@citas.test` | ADMIN |
| `laura@citas.test` y `joseph@citas.test` | DOCTOR |
| `ana@citas.test` | PACIENTE |
| `admin@academia.edu` | ADMIN académico |
| `williams@academia.edu` y `laura@academia.edu` | INSTRUCTOR |

## Pruebas

```bash
npm run build
npm test
```

`npm test` compila, inicia una instancia temporal y ejecuta las pruebas de integración. `npm run test:api` ejecuta las pruebas contra un servidor ya encendido.

## Regla del negocio

Un doctor no puede tener dos citas en la misma fecha y hora. La restricción única de Prisma responde `409 CITA_SLOT_TAKEN` cuando se repite el horario. Las citas también manejan los estados `PROGRAMADA`, `CANCELADA` y `COMPLETADA`.

## Búsqueda y paginación

```text
GET /citas?search=ana&status=PROGRAMADA&page=1&limit=10
```

La respuesta incluye `data`, `page`, `limit`, `total` y `X-Total-Count`.

## Rutas médicas

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/auth-citas/register` | Público; crea PACIENTE |
| POST | `/auth-citas/login` | Público |
| GET | `/auth-citas/me` | Usuario médico autenticado |
| GET | `/doctores`, `/doctores/:id` | Público |
| POST | `/auth-citas/doctores` | ADMIN |
| GET, POST, PUT, DELETE | `/especialidades` | Lectura pública; escritura ADMIN |
| GET, POST, PUT, DELETE | `/pacientes` | Según rol y propietario |
| GET, POST, PUT, DELETE | `/citas` y `/citas/:id` | Según rol y propietario |

El módulo académico conserva `/auth`, `/courses` e `/instructors`.

## Errores

Formato único:

```json
{"error":{"code":"VALIDATION_ERROR","message":"Datos de entrada invalidos","details":[]}}
```

Códigos principales: `400 VALIDATION_ERROR`, `401 TOKEN_INVALID`, `403 FORBIDDEN_ROLE`, `404 NOT_FOUND`, `409 CITA_SLOT_TAKEN`, `429 TOO_MANY_REQUESTS`, `500 INTERNAL_ERROR` y `503 DATABASE_UNAVAILABLE`. Ver [docs/codigos-de-error.md](docs/codigos-de-error.md).

## Estructura

```text
.github/workflows/ci.yml
academia/
  prisma/                 schema, migraciones y seeds
  src/
    app.ts, index.ts      configuración y arranque
    routes/               rutas y Swagger
    middleware/           auth, validación, rate limit y errores
    schemas/              Zod
    controllers/          HTTP
    services/              reglas del negocio
    repositories/          Prisma
  Dockerfile
  docker-compose.yml
frontend/                 página de citas
docs/                     errores y evidencias
```

## Frontend

Con la API funcionando, en otra terminal:

```bash
cd frontend
python -m http.server 5500
```

Abra `http://localhost:5500`. Permite iniciar sesión, consultar citas y guardar una cita.

## Despliegue

La API está desplegada en Render.

- **URL pública de la API:** https://citas-medicas-api-lgqj.onrender.com
- **Estado:** https://citas-medicas-api-lgqj.onrender.com/health
- **Swagger de citas:** https://citas-medicas-api-lgqj.onrender.com/api-docs/citas/
- **Swagger académico:** https://citas-medicas-api-lgqj.onrender.com/api-docs/academia/

La API usa PostgreSQL en Render y aplica las migraciones de Prisma durante el despliegue. El frontend está en la carpeta `frontend/` y puede ejecutarse localmente con Live Server o con:

```bash
cd frontend
python -m http.server 5500



