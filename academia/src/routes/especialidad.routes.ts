import { Router } from 'express';
import * as controller from '../controllers/especialidad.controller';
import { requireAuthCita, requireRoleCita } from '../middleware/auth-cita.middleware';
import { validate } from '../middleware/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createEspecialidadSchema, updateEspecialidadSchema } from '../schemas/especialidad.schema';

const router = Router();

/**
 * @swagger
 * /especialidades:
 *   get:
 *     summary: Listar especialidades
 *     tags:
 *       - Especialidades
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Especialidad'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/', controller.getAllEspecialidades);

/**
 * @swagger
 * /especialidades/{id}:
 *   get:
 *     summary: Consultar especialidad por ID
 *     tags:
 *       - Especialidades
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Especialidad'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/:id', validate(idParamSchema, 'params'), controller.getEspecialidadById);

/**
 * @swagger
 * /especialidades:
 *   post:
 *     summary: Crear especialidad
 *     tags:
 *       - Especialidades
 *     security:
 *       - bearerCitas: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EspecialidadInput'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Especialidad'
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
router.post('/', requireAuthCita, requireRoleCita('ADMIN'), validate(createEspecialidadSchema), controller.createEspecialidad);

/**
 * @swagger
 * /especialidades/{id}:
 *   put:
 *     summary: Actualizar especialidad
 *     tags:
 *       - Especialidades
 *     security:
 *       - bearerCitas: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EspecialidadUpdate'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Especialidad'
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
router.put('/:id', requireAuthCita, requireRoleCita('ADMIN'), validate(idParamSchema, 'params'), validate(updateEspecialidadSchema), controller.updateEspecialidad);

/**
 * @swagger
 * /especialidades/{id}:
 *   delete:
 *     summary: Eliminar especialidad
 *     tags:
 *       - Especialidades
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
router.delete('/:id', requireAuthCita, requireRoleCita('ADMIN'), validate(idParamSchema, 'params'), controller.deleteEspecialidad);

export default router;
