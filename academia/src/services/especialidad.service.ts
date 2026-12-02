import { EspecialidadInput } from "../models/especialidad.model";
import * as especialidadRepository from "../repositories/especialidad.repository";
import { AppError } from '../errors/app-error';

export function listEspecialidades() {
  return especialidadRepository.findAll();
}

export async function findEspecialidadById(id: number) {
  const especialidad = await especialidadRepository.findById(id);

  if (!especialidad) {
    throw new AppError(
      404,
      'Especialidad no encontrada',
      'ESPECIALIDAD_NOT_FOUND'
    );
  }

  return especialidad;
}

export function createEspecialidad(data: EspecialidadInput) {
  return especialidadRepository.create(data);
}

export async function updateEspecialidad(
  id: number,
  data: Partial<EspecialidadInput>
) {
  const especialidad = await especialidadRepository.update(id, data);

  if (!especialidad) {
    throw new AppError(
      404,
      'Especialidad no encontrada',
      'ESPECIALIDAD_NOT_FOUND'
    );
  }

  return especialidad;
}

export async function deleteEspecialidad(id: number) {
  const deleted = await especialidadRepository.remove(id);

  if (!deleted) {
    throw new AppError(
      404,
      'Especialidad no encontrada',
      'ESPECIALIDAD_NOT_FOUND'
    );
  }

  return deleted;
}
