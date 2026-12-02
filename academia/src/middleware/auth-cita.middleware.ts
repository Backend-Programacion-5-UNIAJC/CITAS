import { Request, Response, NextFunction } from 'express';
import { verifyToken, getProfile } from '../services/auth-cita.service';
import { AuthUsuarioCita, RoleCita } from '../models/usuario-cita.model';
import { AppError } from '../errors/app-error';
export interface AuthCitaRequest extends Request { usuarioCita?: AuthUsuarioCita; }
export async function requireAuthCita(req: AuthCitaRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new AppError(401, 'Token no proporcionado', 'TOKEN_MISSING'));
  }
  let tokenUser: AuthUsuarioCita;
  try { tokenUser = verifyToken(header.split(' ')[1]); }
  catch { return next(new AppError(401, 'Token invalido o expirado', 'TOKEN_INVALID')); }
  // Consultar la cuenta evita seguir aceptando un rol antiguo o una cuenta eliminada.
  try {
    const user = await getProfile(tokenUser.id);
    req.usuarioCita = { id: user.id, role: user.role };
  } catch (error) {
    if (error instanceof AppError && error.code === 'USER_NOT_FOUND') {
      return next(new AppError(401, 'La cuenta ya no existe', 'TOKEN_INVALID'));
    }
    return next(error);
  }
  next();
}
export function requireRoleCita(...roles: RoleCita[]) {
  return (req: AuthCitaRequest, res: Response, next: NextFunction) => {
    if (!req.usuarioCita || !roles.includes(req.usuarioCita.role)) {
      return next(new AppError(403, 'No tienes permisos para esta accion', 'FORBIDDEN_ROLE'));
    }
    next();
  };
}
