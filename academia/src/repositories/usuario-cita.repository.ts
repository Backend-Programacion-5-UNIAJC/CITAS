import { prisma } from '../lib/prisma';
import { RegisterUsuarioCitaInput, RegisterDoctorInput } from '../models/usuario-cita.model';

const safeFields = { id: true, name: true, email: true, role: true } as const;
export function findByEmail(email: string) {
  return prisma.usuarioCita.findUnique({ where: { email } });
}
export function findById(id: number) {
  return prisma.usuarioCita.findUnique({ where: { id }, select: safeFields });
}
// La escritura anidada crea cuenta y perfil juntos: si falla uno, no se guarda ninguno.
export function createPaciente(data: RegisterUsuarioCitaInput) {
  const { name, email, password, phone } = data;
  return prisma.usuarioCita.create({
    data: { name, email, password, role: 'PACIENTE',
      paciente: { create: { name, email, phone } } },
    select: safeFields
  });
}
export function createDoctor(data: RegisterDoctorInput) {
  const { name, email, password, especialidadId } = data;
  return prisma.usuarioCita.create({
    data: { name, email, password, role: 'DOCTOR',
      doctor: { create: { name, email, especialidad: { connect: { id: especialidadId } } } } },
    select: safeFields
  });
}
