import * as courseRepository from '../repositories/course.repository';
import { AuthUser } from '../models/user.model';
import { CourseInput } from '../models/course.model';
import * as instructorRepository from '../repositories/instructor.repository';
import { AppError } from '../errors/app-error';


export async function listCourses() {
  return courseRepository.findAll();
}

export async function findCourseById(id: number) {
  const course = await courseRepository.findById(id);

  if (!course) {
    throw new AppError(
      404,
      'Curso no encontrado',
      'COURSE_NOT_FOUND'
    );
  }

  return course;
}

export async function createCourse(data: CourseInput, user: AuthUser) {
  if (user.role === 'INSTRUCTOR') {
    const instructor = await instructorRepository.findByUserId(user.id);

    if (!instructor) {
      throw new AppError(
        403,
        'Tu usuario no tiene un perfil de instructor vinculado',
        'INSTRUCTOR_PROFILE_REQUIRED'
      );
    }

    data.instructorId = instructor.id;
  }

  return courseRepository.create(data);
}

export async function updateCourse(
  id: number,
  data: Partial<CourseInput>
) {
  return courseRepository.update(id, data);
}

export async function deleteCourse(id: number) {
  return courseRepository.remove(id);
}

export async function updateCourseAsOwner(
  id: number,
  user: AuthUser,
  data: Partial<CourseInput>
) {
  await assertOwner(id, user);

  return courseRepository.update(id, data);
}
export async function deleteCourseAsOwner(
  id: number,
  user: AuthUser
) {
  await assertOwner(id, user);

  return courseRepository.remove(id);
}
async function assertOwner(id: number, user: AuthUser) {
  const course = await courseRepository.findWithOwner(id);

  if (!course) {
    throw new AppError(
      404,
      'Curso no encontrado',
      'COURSE_NOT_FOUND'
    );
  }

  if (user.role !== 'ADMIN' && course.instructor?.userId !== user.id) {
    throw new AppError(
      403,
      'Solo el instructor dueño o un administrador pueden modificarlo',
      'NOT_COURSE_OWNER'
    );
  }
}
