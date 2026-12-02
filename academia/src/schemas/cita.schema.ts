import { z } from 'zod';
export const createCitaSchema = z.object({
  pacienteId: z.coerce.number().int().positive(),
  doctorId: z.coerce.number().int().positive().optional(),
  fechaHora: z.iso.datetime({ offset: true, error: 'fechaHora debe incluir fecha, hora y zona horaria' })
});
export const updateCitaSchema = z.object({
  fechaHora: z.iso.datetime({ offset: true }).optional(),
  status: z.enum(['PROGRAMADA', 'CANCELADA', 'COMPLETADA']).optional()
}).refine(data => Object.keys(data).length > 0, 'Envie al menos un campo para actualizar');
