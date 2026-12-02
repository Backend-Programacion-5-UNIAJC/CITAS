import { Response } from 'express';
import { AuthCitaRequest } from '../middleware/auth-cita.middleware';
import * as service from '../services/doctor.service';
export async function getAllDoctores(req: AuthCitaRequest, res: Response) {
  res.json(await service.listDoctores());
}
export async function getDoctorById(req: AuthCitaRequest, res: Response) {
  res.json(await service.findDoctorById(Number(req.params.id)));
}
export async function createDoctor(req: AuthCitaRequest, res: Response) {
  res.status(201).json(await service.createDoctor(req.body));
}
export async function updateDoctor(req: AuthCitaRequest, res: Response) {
  res.json(await service.updateDoctor(Number(req.params.id), req.body, req.usuarioCita!));
}
export async function deleteDoctor(req: AuthCitaRequest, res: Response) {
  await service.deleteDoctor(Number(req.params.id));
  res.status(204).send();
}
