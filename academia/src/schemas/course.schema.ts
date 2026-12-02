import { z } from 'zod';

export const createCourseSchema = z.object({
  title: z
    .string({ error: 'title es obligatorio' })
    .trim()
    .min(3, 'title debe tener al menos 3 caracteres'),

  capacity: z.coerce
    .number({ error: 'capacity debe ser un numero' })
    .int('capacity debe ser un entero')
    .positive('capacity debe ser mayor que 0'),

  instructorId: z.coerce
    .number()
    .int()
    .positive('instructorId debe ser mayor que 0')
    .optional()
});

export const updateCourseSchema = createCourseSchema
  .omit({ instructorId: true })
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Envie al menos un campo para actualizar'
  );
