import { Router } from 'express';
import * as controller from '../controllers/instructor.controller';
import { requireAuth, requireRole } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createInstructorSchema, updateInstructorSchema } from '../schemas/instructor.schema';

const router = Router();

/**
 * @swagger
 * /instructors:
 *   get:
 *     summary: Listar instructores
 *     tags:
 *       - Instructores
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Instructor'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/', controller.getAllInstructors);

/**
 * @swagger
 * /instructors/{id}:
 *   get:
 *     summary: Consultar instructor por ID
 *     tags:
 *       - Instructores
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Instructor'
 *       '400':
 *         $ref: '#/components/responses/ValidationError'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *       '503':
 *         $ref: '#/components/responses/DatabaseUnavailable'
 */
router.get('/:id', validate(idParamSchema, 'params'), controller.getInstructorById);

/**
 * @swagger
 * /instructors:
 *   post:
 *     summary: Crear instructor
 *     tags:
 *       - Instructores
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InstructorInput'
 *     responses:
 *       '201':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Instructor'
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
router.post('/', requireAuth, requireRole('ADMIN'), validate(createInstructorSchema), controller.createInstructor);

/**
 * @swagger
 * /instructors/{id}:
 *   put:
 *     summary: Actualizar instructor
 *     tags:
 *       - Instructores
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InstructorUpdate'
 *     responses:
 *       '200':
 *         description: Operacion realizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Instructor'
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
router.put('/:id', requireAuth, requireRole('ADMIN'), validate(idParamSchema, 'params'), validate(updateInstructorSchema), controller.updateInstructor);

/**
 * @swagger
 * /instructors/{id}:
 *   delete:
 *     summary: Eliminar instructor
 *     tags:
 *       - Instructores
 *     security:
 *       - bearerAuth: []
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
router.delete('/:id', requireAuth, requireRole('ADMIN'), validate(idParamSchema, 'params'), controller.deleteInstructor);

export default router;
