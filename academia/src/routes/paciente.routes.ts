import { Router } from 'express';
import * as controller from '../controllers/paciente.controller';
import { requireAuthCita, requireRoleCita } from '../middleware/auth-cita.middleware';
import { validate } from '../middleware/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createPacienteSchema, updatePacienteSchema } from '../schemas/paciente.schema';

const router = Router();

/**
 * @swagger
 * /pacientes:
 *   get:
 *     summary: Listar pacientes
 *     tags:
 *       - Pacientes
 *     description: Devuelve solo los registros accesibles a la cuenta medica.
 *     security:
 *       - bearerCitas: []
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Paciente'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '403':
 *         $ref: '#/components/responses/Forbidden'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/', requireAuthCita, controller.getAllPacientes);

/**
 * @swagger
 * /pacientes/{id}:
 *   get:
 *     summary: Consultar paciente por ID
 *     tags:
 *       - Pacientes
 *     security:
 *       - bearerCitas: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '403':
 *         $ref: '#/components/responses/Forbidden'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/:id', requireAuthCita, validate(idParamSchema, 'params'), controller.getPacienteById);

/**
 * @swagger
 * /pacientes:
 *   post:
 *     summary: Crear paciente
 *     tags:
 *       - Pacientes
 *     description: >-
 *       Crea un perfil sin cuenta. El registro publico /auth-citas/register crea cuenta y perfil
 *       juntos.
 *     security:
 *       - bearerCitas: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PacienteInput'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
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
router.post('/', requireAuthCita, requireRoleCita('ADMIN'), validate(createPacienteSchema), controller.createPaciente);

/**
 * @swagger
 * /pacientes/{id}:
 *   put:
 *     summary: Actualizar paciente
 *     tags:
 *       - Pacientes
 *     description: Solo ADMIN o el dueño.
 *     security:
 *       - bearerCitas: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PacienteUpdate'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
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
router.put('/:id', requireAuthCita, requireRoleCita('ADMIN', 'PACIENTE'), validate(idParamSchema, 'params'), validate(updatePacienteSchema), controller.updatePaciente);

/**
 * @swagger
 * /pacientes/{id}:
 *   delete:
 *     summary: Eliminar paciente
 *     tags:
 *       - Pacientes
 *     security:
 *       - bearerCitas: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       '204':
 *         description: Operacion realizada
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
router.delete('/:id', requireAuthCita, requireRoleCita('ADMIN'), validate(idParamSchema, 'params'), controller.deletePaciente);

export default router;
