import { prisma } from '../lib/prisma';
import { AuthUsuarioCita } from '../models/usuario-cita.model';
import { UpdateCitaInput } from '../models/cita.model';
export function findAll(user: AuthUsuarioCita, query: { search?: string; status?: 'PROGRAMADA' | 'CANCELADA' | 'COMPLETADA'; page: number; limit: number }) {
  const where = user.role === 'ADMIN' ? {} : user.role === 'DOCTOR'
    ? { doctor: { usuarioId: user.id } } : { paciente: { usuarioId: user.id } };
  const filters = { ...where, ...(query.status ? { status: query.status } : {}), ...(query.search ? {
    OR: [{ doctor: { name: { contains: query.search, mode: 'insensitive' as const } } }, { paciente: { name: { contains: query.search, mode: 'insensitive' as const } } }]
  } : {}) };
  return Promise.all([
    prisma.cita.findMany({ where: filters, orderBy: { fechaHora: 'asc' }, skip: (query.page - 1) * query.limit, take: query.limit, include: { doctor: true, paciente: true } }),
    prisma.cita.count({ where: filters })
  ]);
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
