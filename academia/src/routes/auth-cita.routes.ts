import { Router } from 'express';
import * as controller from '../controllers/auth-cita.controller';
import { requireAuthCita, requireRoleCita } from '../middleware/auth-cita.middleware';
import { validate } from '../middleware/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { loginSchema } from '../schemas/auth.schema';
import { registerPacienteSchema, registerDoctorSchema } from '../schemas/auth-cita.schema';
import { loginLimiter } from '../middleware/rate-limit.middleware';

const router = Router();

/**
 * @swagger
 * /auth-citas/register:
 *   post:
 *     summary: Registrar un paciente y su cuenta
 *     tags:
 *       - Autenticacion medica
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterPaciente'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioCita'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '409':
 *         $ref: '#/components/responses/Conflict'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.post('/register', validate(registerPacienteSchema), controller.register);

/**
 * @swagger
 * /auth-citas/login:
 *   post:
 *     summary: Iniciar sesion y obtener un token
 *     tags:
 *       - Autenticacion medica
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Token'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.post('/login', loginLimiter, validate(loginSchema), controller.login);

/**
 * @swagger
 * /auth-citas/me:
 *   get:
 *     summary: Consultar mi cuenta
 *     tags:
 *       - Autenticacion medica
 *     security:
 *       - bearerCitas: []
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioCita'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/me', requireAuthCita, controller.me);

/**
 * @swagger
 * /auth-citas/doctores:
 *   post:
 *     summary: Crear cuenta y perfil de doctor
 *     tags:
 *       - Autenticacion medica
 *     security:
 *       - bearerCitas: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterDoctor'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioCita'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '403':
 *         $ref: '#/components/responses/Forbidden'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '409':
 *         $ref: '#/components/responses/Conflict'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.post('/doctores', requireAuthCita, requireRoleCita('ADMIN'), validate(registerDoctorSchema), controller.registerDoctor);

export default router;
