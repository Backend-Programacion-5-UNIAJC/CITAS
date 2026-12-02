import { z } from 'zod';
import { registerSchema } from './auth.schema';
export const registerPacienteSchema = registerSchema.extend({
  phone: z.string({ error: 'phone es obligatorio' }).trim().min(1, 'phone no puede estar vacio')
});
export const registerDoctorSchema = registerSchema.extend({
  especialidadId: z.coerce.number().int().positive()
});
