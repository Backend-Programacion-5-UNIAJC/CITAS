import { z } from 'zod';

export const createDoctorSchema = z.object({
  name: z
    .string({ error: 'name es obligatorio' })
    .trim()
    .min(2, 'name debe tener al menos 2 caracteres'),

  email: z.email('email no es valido'),

  especialidadId: z.coerce
    .number({ error: 'especialidadId debe ser un numero' })
    .int('especialidadId debe ser un entero')
    .positive('especialidadId debe ser mayor que 0')
});

export const updateDoctorSchema = createDoctorSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Envie al menos un campo para actualizar'
  );
