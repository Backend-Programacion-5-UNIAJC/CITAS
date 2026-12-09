import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';
import { AppError } from '../errors/app-error';

export function validate(
  schema: ZodType,
  source: 'body' | 'params' | 'query' = 'body'
) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source] ?? {});

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        campo: issue.path.join('.'),
        mensaje: issue.message
      }));

      return next(
        new AppError(
          400,
          'Datos de entrada invalidos',
          'VALIDATION_ERROR',
          details
        )
      );
    }

    if (source === 'body') {
      req.body = result.data;
    } else if (source === 'query') {
      req.query = result.data as Request['query'];
    }

    next();
  };
}
