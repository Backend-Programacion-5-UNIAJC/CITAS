import { Prisma } from '@prisma/client';
import * as repository from '../repositories/cita.repository';
import * as doctorRepository from '../repositories/doctor.repository';
import * as pacienteRepository from '../repositories/paciente.repository';
import { AuthUsuarioCita } from '../models/usuario-cita.model';
import { CitaInput, UpdateCitaInput } from '../models/cita.model';
import { AppError } from '../errors/app-error';
function conflict(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
    throw new AppError(409, 'El doctor ya tiene una cita en esa fecha y hora', 'CITA_SLOT_TAKEN');
  }
  throw error;
}
export function listCitas(user: AuthUsuarioCita, query: { search?: string; status?: 'PROGRAMADA' | 'CANCELADA' | 'COMPLETADA'; page: number; limit: number }) { return repository.findAll(user, query); }
async function assertOwner(id: number, user: AuthUsuarioCita, write = false) {
  const cita = await repository.findWithOwner(id);
  if (!cita) throw new AppError(404, 'Cita no encontrada', 'CITA_NOT_FOUND');
  if (user.role === 'ADMIN') return;
  if (user.role === 'DOCTOR' && cita.doctor.usuarioId === user.id) return;
  if (!write && user.role === 'PACIENTE' && cita.paciente.usuarioId === user.id) return;
  throw new AppError(403, 'No tienes permiso sobre esta cita', 'NOT_CITA_OWNER');
}
export async function findCitaById(id: number, user: AuthUsuarioCita) {
  await assertOwner(id, user);
  return repository.findById(id);
}
export async function createCita(data: CitaInput, user: AuthUsuarioCita) {
  let doctorId = data.doctorId;
  if (user.role === 'DOCTOR') {
    const doctor = await doctorRepository.findByUsuarioId(user.id);
    if (!doctor) throw new AppError(403, 'Falta vincular tu perfil de doctor', 'DOCTOR_PROFILE_REQUIRED');
    doctorId = doctor.id;
  }
  if (!doctorId) throw new AppError(400, 'ADMIN debe indicar doctorId', 'VALIDATION_ERROR');
  if (!await doctorRepository.findById(doctorId)) throw new AppError(404, 'Doctor no encontrado', 'DOCTOR_NOT_FOUND');
  if (!await pacienteRepository.findById(data.pacienteId)) throw new AppError(404, 'Paciente no encontrado', 'PACIENTE_NOT_FOUND');
  try { return await repository.create({ doctorId, pacienteId: data.pacienteId, fechaHora: new Date(data.fechaHora) }); }
  catch (error) { return conflict(error); }
}
export async function updateCita(id: number, data: UpdateCitaInput, user: AuthUsuarioCita) {
  await assertOwner(id, user, true);
  try { return await repository.update(id, data); }
  catch (error) { return conflict(error); }
}
export async function deleteCita(id: number, user: AuthUsuarioCita) {
  await assertOwner(id, user, true);
  await repository.remove(id);
}
