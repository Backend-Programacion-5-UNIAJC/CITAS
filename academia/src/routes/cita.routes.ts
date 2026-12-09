import { Router } from 'express';
import * as controller from '../controllers/cita.controller';
import { requireAuthCita, requireRoleCita } from '../middleware/auth-cita.middleware';
import { validate } from '../middleware/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createCitaSchema, updateCitaSchema, listCitasSchema } from '../schemas/cita.schema';

const router = Router();

/**
 * @swagger
 * /citas:
 *   get:
 *     summary: Listar citas
 *     tags:
 *       - Citas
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
 *                 $ref: '#/components/schemas/Cita'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '403':
 *         $ref: '#/components/responses/Forbidden'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/', requireAuthCita, validate(listCitasSchema, 'query'), controller.getAllCitas);

/**
 * @swagger
 * /citas/{id}:
 *   get:
 *     summary: Consultar cita por ID
 *     tags:
 *       - Citas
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
 *               $ref: '#/components/schemas/Cita'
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
router.get('/:id', requireAuthCita, validate(idParamSchema, 'params'), controller.getCitaById);

/**
 * @swagger
 * /citas:
 *   post:
 *     summary: Crear cita
 *     tags:
 *       - Citas
 *     description: El DOCTOR queda asignado como dueño; ADMIN debe enviar doctorId.
 *     security:
 *       - bearerCitas: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CitaInput'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cita'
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
router.post('/', requireAuthCita, requireRoleCita('DOCTOR', 'ADMIN'), validate(createCitaSchema), controller.createCita);

/**
 * @swagger
 * /citas/{id}:
 *   put:
 *     summary: Actualizar cita
 *     tags:
 *       - Citas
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
 *             $ref: '#/components/schemas/CitaUpdate'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cita'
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
router.put('/:id', requireAuthCita, requireRoleCita('DOCTOR', 'ADMIN'), validate(idParamSchema, 'params'), validate(updateCitaSchema), controller.updateCita);

/**
 * @swagger
 * /citas/{id}:
 *   delete:
 *     summary: Eliminar cita
 *     tags:
 *       - Citas
 *     description: Solo ADMIN o el dueño.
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
router.delete('/:id', requireAuthCita, requireRoleCita('DOCTOR', 'ADMIN'), validate(idParamSchema, 'params'), controller.deleteCita);

export default router;
