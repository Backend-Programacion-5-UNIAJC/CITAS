import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Prisma } from '@prisma/client';
import * as repository from '../repositories/usuario-cita.repository';
import * as especialidadRepository from '../repositories/especialidad.repository';
import { AppError } from '../errors/app-error';
import { AuthUsuarioCita, RegisterUsuarioCitaInput, RegisterDoctorInput } from '../models/usuario-cita.model';

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('Falta JWT_SECRET en el archivo .env');
  return secret;
}
function duplicate(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
    throw new AppError(409, 'El email ya esta registrado', 'EMAIL_TAKEN');
  }
  throw error;
}
export async function register(data: RegisterUsuarioCitaInput) {
  const password = await bcrypt.hash(data.password, 10);
  try { return await repository.createPaciente({ ...data, password }); }
  catch (error) { return duplicate(error); }
}
export async function registerDoctor(data: RegisterDoctorInput) {
  if (!await especialidadRepository.findById(data.especialidadId)) {
    throw new AppError(404, 'Especialidad no encontrada', 'ESPECIALIDAD_NOT_FOUND');
  }
  const password = await bcrypt.hash(data.password, 10);
  try { return await repository.createDoctor({ ...data, password }); }
  catch (error) { return duplicate(error); }
}
export async function login(email: string, password: string) {
  const user = await repository.findByEmail(email);
  const valid = user ? await bcrypt.compare(password, user.password) : false;
  if (!user || !valid) throw new AppError(401, 'Credenciales invalidas', 'INVALID_CREDENTIALS');
  return jwt.sign({ id: user.id, role: user.role }, getSecret(), {
    algorithm: 'HS256', expiresIn: '2h', audience: 'citas'
  });
}
export function verifyToken(token: string): AuthUsuarioCita {
  const payload = jwt.verify(token, getSecret(), { algorithms: ['HS256'], audience: 'citas' });
  if (typeof payload === 'string' || !Number.isInteger(payload.id) || payload.id <= 0 ||
      !['ADMIN', 'DOCTOR', 'PACIENTE'].includes(payload.role)) throw new Error('Token invalido');
  return { id: payload.id, role: payload.role };
}
export async function getProfile(id: number) {
  const user = await repository.findById(id);
  if (!user) throw new AppError(404, 'Usuario no encontrado', 'USER_NOT_FOUND');
  return user;
}
