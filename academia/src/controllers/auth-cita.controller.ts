import { Request, Response } from 'express';
import { AuthCitaRequest } from '../middleware/auth-cita.middleware';
import * as service from '../services/auth-cita.service';
export async function register(req: Request, res: Response) {
  res.status(201).json(await service.register(req.body));
}
export async function login(req: Request, res: Response) {
  res.json({ token: await service.login(req.body.email, req.body.password) });
}
export async function me(req: AuthCitaRequest, res: Response) {
  res.json(await service.getProfile(req.usuarioCita!.id));
}
export async function registerDoctor(req: AuthCitaRequest, res: Response) {
  res.status(201).json(await service.registerDoctor(req.body));
}
