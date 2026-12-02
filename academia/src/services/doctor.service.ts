import { DoctorInput } from '../models/doctor.model';
import { AuthUsuarioCita } from '../models/usuario-cita.model';
import * as repository from '../repositories/doctor.repository';
import { AppError } from '../errors/app-error';
const missing = () => new AppError(404, 'Doctor no encontrado', 'DOCTOR_NOT_FOUND');
export function listDoctores() { return repository.findAll(); }
export async function findDoctorById(id: number) {
  const doctor = await repository.findById(id);
  if (!doctor) throw missing();
  return doctor;
}
export function createDoctor(data: DoctorInput) { return repository.create(data); }
export async function updateDoctor(id: number, data: Partial<DoctorInput>, user: AuthUsuarioCita) {
  const doctor = await findDoctorById(id);
  if (user.role !== 'ADMIN' && doctor.usuarioId !== user.id) {
    throw new AppError(403, 'Solo el doctor dueño o un administrador pueden editarlo', 'NOT_DOCTOR_OWNER');
  }
  if (user.role !== 'ADMIN' && data.especialidadId !== undefined && data.especialidadId !== doctor.especialidadId) {
    throw new AppError(403, 'Solo ADMIN puede cambiar la especialidad', 'FORBIDDEN_ROLE');
  }
  const updated = await repository.update(id, data);
  if (!updated) throw missing();
  return updated;
}
export async function deleteDoctor(id: number) {
  if (!await repository.remove(id)) throw missing();
}
