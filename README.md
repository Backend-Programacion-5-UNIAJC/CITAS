# CITAS — API de citas médicas

Proyecto de Programación V para gestionar pacientes, doctores, especialidades y citas.
Incluye el ejemplo académico de cursos e instructores.
Estructura: Routes → Controller → Service → Repository → Prisma/PostgreSQL.

**Equipo:** Karen Caicedo y Yoseph Orozco.

## Instalación y ejecución

Requisitos: Node.js 20 o superior y Docker Desktop abierto. Desde la carpeta `academia`:

```bash
npm install
cp .env.example .env
```

Completar `DATABASE_URL`, `JWT_SECRET` y `PORT` en `.env`.
Los datos de PostgreSQL local están en `docker-compose.yml`. Después ejecutar:

```bash
docker compose up -d
npx prisma migrate deploy
npx prisma generate
npx tsx prisma/seed.ts
SEED_CITAS_PASSWORD='Clave123*' npm run seed:citas
npm run dev
```

Comandos para Git Bash. El seed médico conserva las cuentas existentes.
Las cuentas de demostración creadas con ese comando usan `Clave123*`:

| Módulo | ADMIN | Otros roles |
|---|---|---|
| Citas | admin@citas.test | DOCTOR: laura@citas.test / joseph@citas.test; PACIENTE: ana@citas.test |
| Academia | admin@academia.edu | INSTRUCTOR: williams@academia.edu / laura@academia.edu |

## Documentación de la API

Con el servidor corriendo (`npm run dev`):

- **Citas médicas:** http://localhost:3000/api-docs/citas/
- **Academia:** http://localhost:3000/api-docs/academia/
- **API completa:** http://localhost:3000/api-docs/
- **Contrato JSON completo:** http://localhost:3000/api-docs.json
- Contratos separados: `/api-docs/citas.json` y `/api-docs/academia.json`.

### Cómo probar una ruta protegida

1. En Swagger CITAS, abrir `POST /auth-citas/login` → **Try it out**.
2. Enviar `ana@citas.test` y la contraseña de demostración → **Execute**.
3. Copiar el token real de la respuesta `200`, sin comillas.
4. Pulsar **Authorize → bearerCitas**, pegar el token, aplicar y cerrar.
5. Ejecutar `GET /auth-citas/me`: debe responder `200` sin mostrar la contraseña.

Para Academia usar `/auth/login` y `bearerAuth`. Los tokens de los dos módulos no se intercambian.
El registro médico crea una cuenta PACIENTE y su perfil; ADMIN crea cuentas de doctores
mediante `/auth-citas/doctores`. Los POST de `/pacientes` y `/doctores` crean perfiles sin login.

### Evidencias

![Documentación de CITAS](docs/swagger/pagina.png)

[Login exitoso](docs/swagger/login.jpg) · [Ruta protegida](docs/swagger/protegida.png)

### Permisos médicos

| Operación | Público | ADMIN médico | DOCTOR | PACIENTE |
|---|---|---|---|---|
| Registro paciente y login | Permitido | Permitido | Permitido | Permitido |
| Crear cuenta de doctor | Denegado | Permitido | Denegado | Denegado |
| GET doctores/especialidades | Permitido | Permitido | Permitido | Permitido |
| POST/DELETE doctores | Denegado | Permitido | Denegado | Denegado |
| PUT doctores | Denegado | Permitido | Solo propio; sin cambiar especialidad | Denegado |
| POST/PUT/DELETE especialidades | Denegado | Permitido | Denegado | Denegado |
| GET pacientes | Denegado | Todos | Solo pacientes con citas asignadas | Solo propio |
| POST/DELETE pacientes | Denegado | Permitido | Denegado | Denegado |
| PUT pacientes | Denegado | Permitido | Denegado | Solo propio |
| GET citas | Denegado | Todas | Solo propias | Solo propias |
| POST citas | Denegado | Permitido | A su nombre | Denegado |
| PUT/DELETE citas | Denegado | Permitido | Solo propias | Denegado |

Las citas no pueden repetir doctor y fecha/hora de inicio, incluso si están canceladas.
Un doctor solo modifica sus citas; un paciente consulta las propias.

### Permisos académicos

| Operación | Público | ADMIN | INSTRUCTOR | STUDENT |
|---|---|---|---|---|
| GET cursos/instructores | Permitido | Permitido | Permitido | Permitido |
| POST cursos | Denegado | Permitido | Con perfil vinculado | Denegado |
| PUT/DELETE cursos | Denegado | Permitido | Solo dueño | Denegado |
| POST/PUT/DELETE instructores | Denegado | Permitido | Denegado | Denegado |

### Errores de la API

Formato: `{ "error": { "code": "...", "message": "..." } }`.
Los errores de validación pueden incluir `details` con los campos incorrectos.

| HTTP | code | Cuándo |
|---|---|---|
| 400 | VALIDATION_ERROR | Body/ID inválido, actualización vacía o falta doctorId para ADMIN |
| 400 | INVALID_JSON | JSON mal escrito |
| 401 | TOKEN_MISSING | Falta Authorization Bearer |
| 401 | TOKEN_INVALID | Token falso, vencido, de otro módulo o cuenta médica eliminada |
| 401 | INVALID_CREDENTIALS | Email o contraseña incorrectos |
| 403 | FORBIDDEN_ROLE | Rol sin permiso o doctor intenta cambiar su especialidad |
| 403 | NOT_COURSE_OWNER | Instructor no dueño del curso |
| 403 | NOT_PATIENT_OWNER | Sin permiso para ese paciente |
| 403 | NOT_DOCTOR_OWNER | Doctor intenta editar otro perfil |
| 403 | NOT_CITA_OWNER | Cuenta sin permiso sobre la cita |
| 403 | INSTRUCTOR_PROFILE_REQUIRED | Falta perfil académico vinculado |
| 403 | DOCTOR_PROFILE_REQUIRED | Falta perfil médico vinculado |
| 404 | USER_NOT_FOUND | Cuenta inexistente |
| 404 | COURSE_NOT_FOUND | Curso inexistente |
| 404 | INSTRUCTOR_NOT_FOUND | Instructor inexistente |
| 404 | PACIENTE_NOT_FOUND | Paciente inexistente |
| 404 | DOCTOR_NOT_FOUND | Doctor inexistente |
| 404 | ESPECIALIDAD_NOT_FOUND | Especialidad inexistente |
| 404 | CITA_NOT_FOUND | Cita inexistente |
| 404 | ROUTE_NOT_FOUND | Ruta inexistente |
| 404 | NOT_FOUND | Registro desapareció durante una operación Prisma (P2025) |
| 409 | EMAIL_TAKEN | Correo repetido en registro |
| 409 | DUPLICATE | Otro valor único repetido (P2002) |
| 409 | CITA_SLOT_TAKEN | Doctor ya tiene una cita en ese instante |
| 409 | RELATION_CONFLICT | Referencia inválida o borrado con dependencias (P2003) |
| 500 | INTERNAL_ERROR | Error inesperado; sin stack en producción |
| 503 | DATABASE_UNAVAILABLE | No se puede conectar con la base |

## Compilar y verificar

Desde `academia`, detener el servidor de desarrollo antes de iniciar el compilado:

```bash
npm run build
NODE_ENV=production npm start
```

Comprobar que `/api-docs` sigue funcionando. Conservar `src/routes` junto con `dist`,
porque Swagger lee sus comentarios. `.env` y `dist/` están en `.gitignore`.

En otra terminal, `npm run test:api` ejecuta pruebas con datos temporales sobre la base local.
Colección Postman: [CITAS](docs/postman/CITAS.postman_collection.json).


