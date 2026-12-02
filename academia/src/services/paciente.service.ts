import { PacienteInput } from '../models/paciente.model';
import { AuthUsuarioCita } from '../models/usuario-cita.model';
import * as repository from '../repositories/paciente.repository';
import { AppError } from '../errors/app-error';
const missing = () => new AppError(404, 'Paciente no encontrado', 'PACIENTE_NOT_FOUND');
export function listPacientes(user: AuthUsuarioCita) { return repository.findVisible(user); }
export async function findPacienteById(id: number, user: AuthUsuarioCita) {
  const paciente = await repository.findById(id);
  if (!paciente) throw missing();
  if (user.role === 'ADMIN' || (user.role === 'PACIENTE' && paciente.usuarioId === user.id)) return paciente;
  if (user.role === 'DOCTOR' && await repository.doctorAtiende(id, user.id)) return paciente;
  throw new AppError(403, 'No tienes acceso a este paciente', 'NOT_PATIENT_OWNER');
}
export function createPaciente(data: PacienteInput) { return repository.create(data); }
export async function updatePaciente(id: number, data: Partial<PacienteInput>, user: AuthUsuarioCita) {
  const paciente = await repository.findById(id);
  if (!paciente) throw missing();
  if (user.role !== 'ADMIN' && (user.role !== 'PACIENTE' || paciente.usuarioId !== user.id)) {
    throw new AppError(403, 'Solo el paciente dueño o un administrador pueden editarlo', 'NOT_PATIENT_OWNER');
  }
  const updated = await repository.update(id, data);
  if (!updated) throw missing();
  return updated;
}
export async function deletePaciente(id: number) {
  if (!await repository.remove(id)) throw missing();
}
