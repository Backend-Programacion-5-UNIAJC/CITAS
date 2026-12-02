import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
//import { AuthRequest } from '../middlewares/auth.middleware';
import {AuthRequest} from '../middleware/auth.middleware';

export async function register(req: Request, res: Response) {
  const user = await authService.register(req.body);

  return res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const token = await authService.login(
    req.body.email,
    req.body.password
  );

  return res.status(200).json({ token });
}

export async function me(req: AuthRequest, res: Response) {
  const user = await authService.getProfile(req.user!.id);

  return res.status(200).json(user);
}
