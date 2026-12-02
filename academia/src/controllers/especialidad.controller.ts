import { Request, Response } from 'express';
import * as especialidadService from '../services/especialidad.service';

export async function getAllEspecialidades(req: Request, res: Response) {
  res.status(200).json(await especialidadService.listEspecialidades());
}

export async function getEspecialidadById(req: Request, res: Response) {
  res.status(200).json(
    await especialidadService.findEspecialidadById(Number(req.params.id))
  );
}

export async function createEspecialidad(req: Request, res: Response) {
  res.status(201).json(
    await especialidadService.createEspecialidad(req.body)
  );
}

export async function updateEspecialidad(req: Request, res: Response) {
  res.status(200).json(
    await especialidadService.updateEspecialidad(
      Number(req.params.id),
      req.body
    )
  );
}

export async function deleteEspecialidad(req: Request, res: Response) {
  await especialidadService.deleteEspecialidad(Number(req.params.id));
  res.status(204).send();
}
