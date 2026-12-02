import { z } from 'zod';

export const createPacienteSchema = z.object({
  name: z
    .string({ error: 'name es obligatorio' })
    .trim()
    .min(2, 'name debe tener al menos 2 caracteres'),

  email: z.email('email no es valido'),

  phone: z
    .string({ error: 'phone es obligatorio' })
    .trim()
    .min(1, 'phone no puede estar vacio')
});

export const updatePacienteSchema = createPacienteSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Envie al menos un campo para actualizar'
  );
