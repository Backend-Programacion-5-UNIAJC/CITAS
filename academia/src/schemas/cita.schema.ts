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

export const listCitasSchema = z.object({
  search: z.string().trim().max(100, 'search es muy largo').optional(),
  status: z.enum(['PROGRAMADA', 'CANCELADA', 'COMPLETADA']).optional(),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});
