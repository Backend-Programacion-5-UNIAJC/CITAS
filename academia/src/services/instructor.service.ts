import * as instructorRepository from '../repositories/instructor.repository';
import { AppError } from '../errors/app-error';

export async function listInstructors() {
  return instructorRepository.findAll();
}

export async function findInstructorById(id: number) {
  const instructor = await instructorRepository.findById(id);

  if (!instructor) {
    throw new AppError(
      404,
      'Instructor no encontrado',
      'INSTRUCTOR_NOT_FOUND'
    );
  }

  return instructor;
}

export async function createInstructor(data: {
  name: string;
  email: string;
}) {
  return instructorRepository.create(data);
}

export async function updateInstructor(
  id: number,
  data: { name?: string; email?: string }
) {
  const instructor = await instructorRepository.update(id, data);

  if (!instructor) {
    throw new AppError(
      404,
      'Instructor no encontrado',
      'INSTRUCTOR_NOT_FOUND'
    );
  }

  return instructor;
}
export async function deleteInstructor(id: number) {
  const deleted = await instructorRepository.remove(id);

  if (!deleted) {
    throw new AppError(
      404,
      'Instructor no encontrado',
      'INSTRUCTOR_NOT_FOUND'
    );
  }

  return deleted;
}
