import { prisma } from '../lib/prisma';
import { AuthUsuarioCita } from '../models/usuario-cita.model';
import { UpdateCitaInput } from '../models/cita.model';
export function findAll(user: AuthUsuarioCita) {
  const where = user.role === 'ADMIN' ? {} : user.role === 'DOCTOR'
    ? { doctor: { usuarioId: user.id } } : { paciente: { usuarioId: user.id } };
  return prisma.cita.findMany({ where, orderBy: { fechaHora: 'asc' } });
}
export function findById(id: number) { return prisma.cita.findUnique({ where: { id } }); }
export function findWithOwner(id: number) {
  return prisma.cita.findUnique({ where: { id }, include: {
    doctor: { select: { usuarioId: true } }, paciente: { select: { usuarioId: true } }
  } });
}
export function create(data: { pacienteId: number; doctorId: number; fechaHora: Date }) {
  return prisma.cita.create({ data });
}
export function update(id: number, data: UpdateCitaInput) {
  return prisma.cita.update({ where: { id }, data: {
    status: data.status, fechaHora: data.fechaHora ? new Date(data.fechaHora) : undefined
  } });
}
export function remove(id: number) { return prisma.cita.delete({ where: { id } }); }
