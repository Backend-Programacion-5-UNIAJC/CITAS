import { Response } from 'express';
import { AuthCitaRequest } from '../middleware/auth-cita.middleware';
import * as service from '../services/cita.service';
export async function getAllCitas(req: AuthCitaRequest, res: Response) {
  const [data, total] = await service.listCitas(req.usuarioCita!, req.query as never);
  res.setHeader('X-Total-Count', total);
  res.json({ data, page: Number(req.query.page), limit: Number(req.query.limit), total });
}
export async function getCitaById(req: AuthCitaRequest, res: Response) {
  res.json(await service.findCitaById(Number(req.params.id), req.usuarioCita!));
}
export async function createCita(req: AuthCitaRequest, res: Response) {
  res.status(201).json(await service.createCita(req.body, req.usuarioCita!));
}
export async function updateCita(req: AuthCitaRequest, res: Response) {
  res.json(await service.updateCita(Number(req.params.id), req.body, req.usuarioCita!));
}
export async function deleteCita(req: AuthCitaRequest, res: Response) {
  await service.deleteCita(Number(req.params.id), req.usuarioCita!);
  res.status(204).send();
}
