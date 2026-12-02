import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { PacienteInput } from "../models/paciente.model";

function isNotFound(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025";
}

export function findAll() {
  return prisma.paciente.findMany({ orderBy: { id: "asc" } });
}

export function findById(id: number) {
  return prisma.paciente.findUnique({ where: { id } });
}

export function create(data: PacienteInput) {
  return prisma.paciente.create({ data });
}

export async function update(id: number, data: Partial<PacienteInput>) {
  try {
    return await prisma.$transaction(async (tx) => {
      const profile = await tx.paciente.update({ where: { id }, data });
      if (profile.usuarioId !== null) {
        await tx.usuarioCita.update({ where: { id: profile.usuarioId },
          data: { name: profile.name, email: profile.email } });
      }
      return profile;
    });
  } catch (error) {
    if (isNotFound(error)) {
      return null;
    }
    throw error;
  }
}

export async function remove(id: number): Promise<boolean> {
  try {
    await prisma.paciente.delete({ where: { id } });
    return true;
  } catch (error) {
    if (isNotFound(error)) {
      return false;
    }
    throw error;
  }
}

export function findByUsuarioId(usuarioId: number) {
  return prisma.paciente.findUnique({ where: { usuarioId } });
}

export function findVisible(user: { id: number; role: string }) {
  const where = user.role === 'ADMIN' ? {} : user.role === 'PACIENTE'
    ? { usuarioId: user.id } : { citas: { some: { doctor: { usuarioId: user.id } } } };
  return prisma.paciente.findMany({ where, orderBy: { id: 'asc' } });
}
export function doctorAtiende(pacienteId: number, usuarioId: number) {
  return prisma.cita.findFirst({ where: { pacienteId, doctor: { usuarioId } }, select: { id: true } });
}
