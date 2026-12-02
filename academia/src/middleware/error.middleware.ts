import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { AppError } from '../errors/app-error';

// ruta que no existe se convertira en un error mas con el msmo formato 
export function NotFoundMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  next(
    new AppError(
      404,
      `No existe la ruta ${req.method} ${req.originalUrl}`,
      'ROUTE_NOT_FOUND'
    )
  );
}

// Middleware de errores: Express lo reconoce por que tiene 4 estados.
// debe colocarse al final de index.ts despues de todas las rutas.

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // 1. Errores esperados de nuestra API.
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details ? { details: err.details } : {})
      }
    });
  }

  // 2. JSON mal escrito.
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'El cuerpo de la peticion no es un JSON valido'
      }
    });
  }

  // 3. Errores conocidos de Prisma.
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(409).json({
        error: {
          code: 'DUPLICATE',
          message: 'Ya existe un registro con ese valor unico'
        }
      });
    }

    if (err.code === 'P2025') {
      return res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Registro no encontrado'
        }
      });
    }

    if (err.code === 'P2003') {
      return res.status(409).json({
        error: {
          code: 'RELATION_CONFLICT',
          message: 'La operacion viola una relacion entre registros'
        }
      });
    }
  }

  // 4. Base de datos no disponible.
  const sinBase = ['P1001', 'P1002', 'P1017'];

  if (
    err instanceof Prisma.PrismaClientInitializationError ||
    (err instanceof Prisma.PrismaClientKnownRequestError &&
      sinBase.includes(err.code))
  ) {
    console.error(err);

    return res.status(503).json({
      error: {
        code: 'DATABASE_UNAVAILABLE',
        message: 'Servicio no disponible, intente mas tarde'
      }
    });
  }

  // 5. Cualquier otro error inesperado.
  console.error(err);

  const isDev = process.env.NODE_ENV !== 'production';

  return res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Error interno del servidor',
      ...(isDev && err instanceof Error ? { stack: err.stack } : {})
    }
  });
}