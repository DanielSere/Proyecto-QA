import { Request, Response, NextFunction } from 'express';
import { AccessControlFacade } from '../services/AccessControlFacade';

export const requirePermission = (resource: string, action: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      const accessControl = new AccessControlFacade();
      
      if (!token || !(await accessControl.verifyAccess(token, resource, action))) {
        return res.status(403).json({ 
          error: "No tiene permisos para acceder a este recurso" 
        });
      }
      
      next();
    } catch (error) {
      res.status(500).json({ error: "Error de autorización" });
    }
  };
};

// Middleware específico por perfil
export const requireGerencia = requirePermission('admin', 'manage');
export const requireEjecutivo = requirePermission('prediction', 'read');