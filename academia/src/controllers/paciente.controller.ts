import { Response } from 'express';
import { AuthCitaRequest } from '../middleware/auth-cita.middleware';
import * as service from '../services/paciente.service';
export async function getAllPacientes(req: AuthCitaRequest, res: Response) {
  res.json(await service.listPacientes(req.usuarioCita!));
}
export async function getPacienteById(req: AuthCitaRequest, res: Response) {
  res.json(await service.findPacienteById(Number(req.params.id), req.usuarioCita!));
}
export async function createPaciente(req: AuthCitaRequest, res: Response) {
  res.status(201).json(await service.createPaciente(req.body));
}
export async function updatePaciente(req: AuthCitaRequest, res: Response) {
  res.json(await service.updatePaciente(Number(req.params.id), req.body, req.usuarioCita!));
}
export async function deletePaciente(req: AuthCitaRequest, res: Response) {
  await service.deletePaciente(Number(req.params.id));
  res.status(204).send();
}
