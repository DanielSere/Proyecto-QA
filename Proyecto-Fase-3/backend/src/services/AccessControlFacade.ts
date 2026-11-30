import { AuthService } from './AuthService';
import { IUser, ISession } from '../models/User';

export class AccessControlFacade {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async initialize() {
    await this.authService.initializeDefaultUsers();
  }

  async authenticateUser(email: string, password: string) {
    return this.authService.authenticate(email, password);
  }

  async verifyAccess(sessionId: string, requiredResource: string, requiredAction: string) {
    const session = await this.authService.verifySession(sessionId);
    if (!session) return false;

    return this.authService.hasPermission(session.role, requiredResource, requiredAction);
  }

  async getUserRole(sessionId: string): Promise<string | null> {
    // console.log("session id getuserole: ", sessionId)
    const session = await this.authService.verifySession(sessionId);
    // console.log("session role: ", session)
    return session?.role || null;
  }

  async getSessionUser(sessionId: string) {
    return this.authService.verifySession(sessionId);
  }

  // Métodos específicos por perfil
  async canAccessPredictionModule(sessionId: string): Promise<boolean> {
    return this.verifyAccess(sessionId, 'prediction', 'read');
  }

  async canManageUsers(sessionId: string): Promise<boolean> {
    return this.verifyAccess(sessionId, 'users', 'manage');
  }

  async canConfigureParameters(sessionId: string): Promise<boolean> {
    return this.verifyAccess(sessionId, 'parameters', 'write');
  }

  async canAccessDashboard(sessionId: string): Promise<boolean> {
    return this.verifyAccess(sessionId, 'dashboard', 'read');
  }

  async createUser(email: string, password: string, role: 'gerencia' | 'ejecutivo', sessionId: string) {
    if (!(await this.canManageUsers(sessionId))) {
      throw new Error('No tiene permisos para crear usuarios');
    }
    
    return this.authService.createUser(email, password, role);
  }

  async listUsers(sessionId: string) {
    if (!(await this.canManageUsers(sessionId))) {
      throw new Error('No tiene permisos para listar usuarios');
    }
    
    return this.authService.listUsers();
  }

  async getUserById(userId: string, sessionId: string) {
    // Solo gerencia puede ver otros usuarios
    if (!(await this.canManageUsers(sessionId))) {
      const session = await this.getSessionUser(sessionId);
      if (!session || session.userId.toString() !== userId) {
        throw new Error('No tiene permisos para ver este usuario');
      }
    }
    
    return this.authService.getUserById(userId);
  }

  async updateUser(userId: string, updates: Partial<IUser>, sessionId: string) {
    // Solo gerencia puede actualizar otros usuarios
    if (!(await this.canManageUsers(sessionId))) {
      const session = await this.getSessionUser(sessionId);
      if (!session || session.userId.toString() !== userId) {
        throw new Error('No tiene permisos para actualizar este usuario');
      }
      
      // Usuarios no-gerencia solo pueden actualizar ciertos campos
      const allowedUpdates = ['lastLogin'];
      Object.keys(updates).forEach(key => {
        if (!allowedUpdates.includes(key)) {
          delete updates[key];
        }
      });
    }
    
    return this.authService.updateUser(userId, updates);
  }

  async deleteUser(userId: string, sessionId: string) {
    if (!(await this.canManageUsers(sessionId))) {
      throw new Error('No tiene permisos para eliminar usuarios');
    }
    
    return this.authService.deleteUser(userId);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string, sessionId: string) {
    // Verificar que el usuario está cambiando su propia contraseña
    const session = await this.getSessionUser(sessionId);
    if (!session || session.userId._id.toString() !== userId) {
      throw new Error('Solo puede cambiar su propia contraseña');
    }
    
    return this.authService.changePassword(userId, currentPassword, newPassword);
  }

  async logout(sessionId: string) {
    return this.authService.logout(sessionId);
  }

  async logoutAllUserSessions(userId: string, sessionId: string) {
    if (!(await this.canManageUsers(sessionId))) {
      throw new Error('No tiene permisos para esta acción');
    }
    
    return this.authService.logoutAllUserSessions(userId);
  }
}