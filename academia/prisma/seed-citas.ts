import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();
async function main() {
  const password = process.env.SEED_CITAS_PASSWORD;
  if (!password || password.length < 8) throw new Error('Define SEED_CITAS_PASSWORD con minimo 8 caracteres');
  let especialidad = await prisma.especialidad.findFirst({ where: { name: 'Medicina general' } });
  if (!especialidad) especialidad = await prisma.especialidad.create({ data: { name: 'Medicina general', description: 'Consulta de medicina general' } });
  for (const cuenta of [
    { name: 'Admin Citas', email: 'admin@citas.test', role: 'ADMIN' as const },
    { name: 'Doctora Laura', email: 'laura@citas.test', role: 'DOCTOR' as const },
    { name: 'Doctor Joseph', email: 'joseph@citas.test', role: 'DOCTOR' as const },
    { name: 'Paciente Ana', email: 'ana@citas.test', role: 'PACIENTE' as const }
  ]) {
    // Si la cuenta ya existe se conserva su contraseña y perfil.
    if (await prisma.usuarioCita.findUnique({ where: { email: cuenta.email } })) continue;
    await prisma.usuarioCita.create({ data: {
      ...cuenta, password: await bcrypt.hash(password, 10),
      ...(cuenta.role === 'DOCTOR' ? { doctor: { create: { name: cuenta.name, email: cuenta.email, especialidadId: especialidad.id } } } : {}),
      ...(cuenta.role === 'PACIENTE' ? { paciente: { create: { name: cuenta.name, email: cuenta.email, phone: '3001234567' } } } : {})
    } });
  }
  console.log('Seed medico completado: admin@citas.test, laura@citas.test, joseph@citas.test, ana@citas.test');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
