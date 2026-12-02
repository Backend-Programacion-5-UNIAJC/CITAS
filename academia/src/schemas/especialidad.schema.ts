import { z } from 'zod';

export const createEspecialidadSchema = z.object({
  name: z
    .string({ error: 'name es obligatorio' })
    .trim()
    .min(2, 'name debe tener al menos 2 caracteres'),

  description: z
    .string({ error: 'description es obligatorio' })
    .trim()
    .min(1, 'description no puede estar vacio')
});

export const updateEspecialidadSchema = createEspecialidadSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Envie al menos un campo para actualizar'
  );
