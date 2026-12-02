import { Router } from 'express';
import * as controller from '../controllers/doctor.controller';
import { requireAuthCita, requireRoleCita } from '../middleware/auth-cita.middleware';
import { validate } from '../middleware/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createDoctorSchema, updateDoctorSchema } from '../schemas/doctor.schema';

const router = Router();

/**
 * @swagger
 * /doctores:
 *   get:
 *     summary: Listar doctores
 *     tags:
 *       - Doctores
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Doctor'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/', controller.getAllDoctores);

/**
 * @swagger
 * /doctores/{id}:
 *   get:
 *     summary: Consultar doctor por ID
 *     tags:
 *       - Doctores
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Doctor'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/:id', validate(idParamSchema, 'params'), controller.getDoctorById);

/**
 * @swagger
 * /doctores:
 *   post:
 *     summary: Crear doctor
 *     tags:
 *       - Doctores
 *     description: Crea un perfil sin cuenta. Para crear una cuenta vinculada use /auth-citas/doctores.
 *     security:
 *       - bearerCitas: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DoctorInput'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Doctor'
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
router.post('/', requireAuthCita, requireRoleCita('ADMIN'), validate(createDoctorSchema), controller.createDoctor);

/**
 * @swagger
 * /doctores/{id}:
 *   put:
 *     summary: Actualizar doctor
 *     tags:
 *       - Doctores
 *     description: Solo ADMIN o el dueño. Un doctor solo puede cambiar su nombre y correo.
 *     security:
 *       - bearerCitas: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DoctorUpdate'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Doctor'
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
router.put('/:id', requireAuthCita, requireRoleCita('ADMIN', 'DOCTOR'), validate(idParamSchema, 'params'), validate(updateDoctorSchema), controller.updateDoctor);

/**
 * @swagger
 * /doctores/{id}:
 *   delete:
 *     summary: Eliminar doctor
 *     tags:
 *       - Doctores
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
router.delete('/:id', requireAuthCita, requireRoleCita('ADMIN'), validate(idParamSchema, 'params'), controller.deleteDoctor);

export default router;
