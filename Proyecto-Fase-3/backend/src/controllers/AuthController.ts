import express, { Request, Response, Router } from "express";
import { AccessControlFacade } from "../services/AccessControlFacade";

export default class AuthController {
  public router: Router;
  private accessControl: AccessControlFacade;

  constructor() {
    this.accessControl = new AccessControlFacade();
    this.router = express.Router();
    this.registerRoutes();
    this.initializeDefaultUsers();
  }

  private async initializeDefaultUsers() {
    await this.accessControl.initialize();
  }

  private registerRoutes() {
    this.router.post("/login", this.login.bind(this));
    this.router.post("/logout", this.logout.bind(this));
    this.router.get("/profile", this.verifySession.bind(this), this.getProfile.bind(this));
    this.router.get("/permissions", this.verifySession.bind(this), this.getPermissions.bind(this));
    this.router.put("/profile/password", this.verifySession.bind(this), this.changePassword.bind(this));
    
    // Rutas de gestión de usuarios (solo gerencia)
    this.router.post("/users", this.verifySession.bind(this), this.createUser.bind(this));
    this.router.get("/users", this.verifySession.bind(this), this.listUsers.bind(this));
    this.router.get("/users/:id", this.verifySession.bind(this), this.getUser.bind(this));
    this.router.put("/users/:id", this.verifySession.bind(this), this.updateUser.bind(this));
    this.router.delete("/users/:id", this.verifySession.bind(this), this.deleteUser.bind(this));
    this.router.post("/users/:id/logout-all", this.verifySession.bind(this), this.logoutAllUserSessions.bind(this));
  }

  private async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      // console.log("credenciales: ", email, password)
      
      if (!email || !password) {
        return res.status(400).json({ error: "Email y contraseña requeridos" });
      }

      const result = await this.accessControl.authenticateUser(email, password);
      
      if (!result) {
        return res.status(401).json({ error: "Credenciales incorrectas" });
      }

      // Almacenar sessionId en una cookie HTTP-only para seguridad
      res.cookie('sessionId', result.sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000, // 24 horas
        sameSite: 'strict'
      });

      res.json({
        sessionId: result.sessionId,
        success: true,
        user: { 
          id: result.user._id, 
          email: result.user.email,
          role: result.user.role 
        }
      });
      // console.log("result: ", res)
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  private async logout(req: Request, res: Response) {
    try {
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("logout controller sessionId:", sessionId)


      if (sessionId) {
        await this.accessControl.logout(sessionId);
      }

      // Limpiar cookie
      res.clearCookie('sessionId');
      
      res.json({ success: true, message: "Sesión cerrada" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  private async createUser(req: Request, res: Response) {
    try {
      console.log(req)
      // console.log('Cookies recibidas:', req.cookies);
      // console.log('Headers.cookie:', req.headers.cookie);
      const { email, password, role } = req.body;
      // const sessionId = req.cookies.sessionId;
      // const {sessionId} = req.params;


      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("getPermissions controller sessionId:", sessionId)

      
      if (!email || !password || !role) {
        return res.status(400).json({ error: "Email, contraseña y rol requeridos" });
      }

      if (!['gerencia', 'ejecutivo'].includes(role)) {
        return res.status(400).json({ error: "Rol debe ser 'gerencia' o 'ejecutivo'" });
      }

      const newUser = await this.accessControl.createUser(email, password, role, sessionId);
      
      res.status(201).json({ 
        success: true, 
        message: "Usuario creado",
        user: { id: newUser._id, email: newUser.email, role: newUser.role }
      });
    } catch (err: any) {
      if (err.message.includes('permisos')) {
        return res.status(403).json({ error: err.message });
      }
      if (err.message.includes('ya está registrado')) {
        return res.status(409).json({ error: err.message });
      }
      res.status(500).json({ error: err.message });
    }
  }

  private async listUsers(req: Request, res: Response) {
    try {
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("listUsers controller sessionId:", sessionId)

      const users = await this.accessControl.listUsers(sessionId);
      
      res.json({ success: true, users });
    } catch (err: any) {
      if (err.message.includes('permisos')) {
        return res.status(403).json({ error: err.message });
      }
      res.status(500).json({ error: err.message });
    }
  }

  private async getUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("getUser controller sessionId:", sessionId)
      
      // Solo gerencia puede ver otros usuarios
      if (!(await this.accessControl.canManageUsers(sessionId))) {
        // Si no es gerencia, solo puede ver su propio perfil
        const session = await this.accessControl.getSessionUser(sessionId);
        if (!session || session.userId.toString() !== id) {
          return res.status(403).json({ error: "No tiene permisos para ver este usuario" });
        }
      }

      const user = await this.accessControl.getUserById(id, sessionId);
      if (!user) {
        return res.status(404).json({ error: "Usuario no encontrado" });
      }

      res.json({ success: true, user });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  private async updateUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updates = req.body;
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("updateUsers controller sessionId:", sessionId)
      
      const updatedUser = await this.accessControl.updateUser(id, updates, sessionId);
      
      if (!updatedUser) {
        return res.status(404).json({ error: "Usuario no encontrado" });
      }

      res.json({ success: true, user: updatedUser });
    } catch (err: any) {
      if (err.message.includes('permisos')) {
        return res.status(403).json({ error: err.message });
      }
      res.status(500).json({ error: err.message });
    }
  }

  private async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("deleteUser controller sessionId:", sessionId)
      
      const deleted = await this.accessControl.deleteUser(id, sessionId);
      
      if (!deleted) {
        return res.status(404).json({ error: "Usuario no encontrado" });
      }

      // Si el usuario eliminado tenía sesiones activas, cerrarlas
      await this.accessControl.logoutAllUserSessions(id, sessionId);

      res.json({ success: true, message: "Usuario eliminado" });
    } catch (err: any) {
      if (err.message.includes('permisos')) {
        return res.status(403).json({ error: err.message });
      }
      res.status(500).json({ error: err.message });
    }
  }

  private async logoutAllUserSessions(req: Request, res: Response) {
    try {
      const { id } = req.params;
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("logoutAllUserSessions controller sessionId:", sessionId)
      
      await this.accessControl.logoutAllUserSessions(id, sessionId);
      
      res.json({ success: true, message: "Todas las sesiones del usuario cerradas" });
    } catch (err: any) {
      if (err.message.includes('permisos')) {
        return res.status(403).json({ error: err.message });
      }
      res.status(500).json({ error: err.message });
    }
  }

  private async changePassword(req: Request, res: Response) {
    try {
      const { currentPassword, newPassword } = req.body;
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("changePassword controller sessionId:", sessionId)
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ error: "Contraseña actual y nueva contraseña requeridas" });
      }

      const session = await this.accessControl.getSessionUser(sessionId);
      if (!session) {
        return res.status(401).json({ error: "Sesión inválida" });
      }

      const success = await this.accessControl.changePassword(
        session.userId._id.toString(),
        currentPassword,
        newPassword,
        sessionId
      );

      if (!success) {
        return res.status(400).json({ error: "Contraseña actual incorrecta" });
      }

      // Cerrar todas las sesiones del usuario después de cambiar la contraseña
      await this.accessControl.logoutAllUserSessions(session.userId.toString(), sessionId);

      res.json({ success: true, message: "Contraseña cambiada. Todas las sesiones han sido cerradas." });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  private async getProfile(req: Request, res: Response) {
    try {
      // const sessionId = req.cookies.sessionId;

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("getProfile controller sessionId:", sessionId)

      const session = await this.accessControl.getSessionUser(sessionId);
      
      if (!session) {
        return res.status(401).json({ error: "Sesión inválida" });
      }

      const user = await this.accessControl.getUserById(session.userId._id.toString(), sessionId);
      
      res.json({ 
        success: true,
        user: {
          id: session.userId._id,
          email: session.email,
          role: session.role,
          lastLogin: user?.lastLogin
        }
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  private async getPermissions(req: Request, res: Response) {
    try {
      // const sessionId = req.cookies.sessionId;
      // const {sessionId} = req.params;
      // console.log("getPermission sessionid: ", req)

      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("getPermissions controller sessionId:", sessionId)
      const role = await this.accessControl.getUserRole(sessionId);
      // console.log("getPermission role: ", role)
      
      if (!role) return res.status(401).json({ error: "No autorizado" });

      const permissions = {
        canAccessPrediction: await this.accessControl.canAccessPredictionModule(sessionId),
        canManageUsers: await this.accessControl.canManageUsers(sessionId),
        canConfigureParameters: await this.accessControl.canConfigureParameters(sessionId),
        canAccessDashboard: await this.accessControl.canAccessDashboard(sessionId)
      };

      res.json({ success: true, permissions });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // Middleware para verificar sesión
  private async verifySession(req: Request, res: Response, next: Function) {
    try {
      // Buscar sessionId en múltiples fuentes
      const sessionId =
        req.headers["x-session-id"] ||           // Header personalizado
        req.headers["authorization"]?.toString().replace("Bearer ", "") || // Bearer token
        req.cookies?.sessionId ||                 // Cookies
        req.params?.sessionId ||                  // Params
        req.body?.sessionId ||                    // Body
        req.query?.sessionId;                     // Query string

      console.log("verifySession controller sessionId:", sessionId)

      if (!sessionId) {
        return res.status(401).json({ error: "Sesión requerida" });
      }

      const session = await this.accessControl.getSessionUser(sessionId.toString());

      if (!session) {
        // Limpiar cookie si la sesión esaccessControl inválida
        res.clearCookie("sessionId");
        return res.status(401).json({ error: "Sesión inválida o expirada" });
      }

      // Adjuntar sesión al request
      (req as any).session = session;

      next();
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

}