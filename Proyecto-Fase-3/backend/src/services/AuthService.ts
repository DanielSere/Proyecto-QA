import { User, Permission, Session, IUser, IPermission, ISession } from '../models/User';
import * as bcrypt from 'bcryptjs';

export class AuthService {
  async initializeDefaultUsers() {
    const existingUsers = await User.countDocuments();
    if (existingUsers === 0) {
      const defaultUsers = [
        {
          email: 'gerencia@banco.com',
          password: await bcrypt.hash('gerencia123', 10),
          role: 'gerencia' as const,
          isActive: true
        },
        {
          email: 'ejecutivo@banco.com',
          password: await bcrypt.hash('ejecutivo123', 10),
          role: 'ejecutivo' as const,
          isActive: true
        }
      ];
      
      await User.insertMany(defaultUsers);
      console.log('Usuarios por defecto creados');
    }
  }

  async authenticate(email: string, password: string): Promise<{ user: IUser; sessionId: string } | null> {
    const user = await User.findOne({ email, isActive: true });
    
    if (!user) {
      return null;
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return null;
    }

    // Actualizar último login
    user.lastLogin = new Date();
    await user.save();

    // Crear sesión (24 horas de duración)
    const session = new Session({
      userId: user._id,
      email: user.email,
      role: user.role,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 horas
      isActive: true
    });

    await session.save();
    const sessionId = session._id.toString();

    return { user, sessionId };
  }

  async verifySession(sessionId: string): Promise<ISession | null> {
    try {
      // console.log("session id verifysession: ", sessionId)
      const session = await Session.findOne({
        _id: sessionId,
        isActive: true,
        expiresAt: { $gt: new Date() }
      }).populate('userId', 'email role');

      // console.log("session: ", session)

      return session;
    } catch {
      return null;
    }
  }

  async logout(sessionId: string): Promise<boolean> {
    try {
      const result = await Session.updateOne(
        { _id: sessionId },
        { $set: { isActive: false } }
      );
      return result.modifiedCount > 0;
    } catch {
      return false;
    }
  }

  async logoutAllUserSessions(userId: string): Promise<boolean> {
    try {
      const result = await Session.updateMany(
        { userId, isActive: true },
        { $set: { isActive: false } }
      );
      return result.modifiedCount > 0;
    } catch {
      return false;
    }
  }

  async getUserPermissions(role: string): Promise<IPermission[]> {
    return Permission.find({ role });
  }

  async hasPermission(role: string, resource: string, action: string): Promise<boolean> {
    const permission = await Permission.findOne({ 
      role, 
      resource 
    });
    
    return permission ? permission.actions.includes(action) : false;
  }

  async createUser(email: string, password: string, role: 'gerencia' | 'ejecutivo'): Promise<IUser> {
    // Verificar si el email ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('El email ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = new User({
      email,
      password: hashedPassword,
      role,
      isActive: true
    });

    await newUser.save();
    return newUser;
  }

  async listUsers(): Promise<IUser[]> {
    return User.find({}, { password: 0 }); // Excluir contraseñas
  }

  async deleteUser(userId: string): Promise<boolean> {
    const result = await User.deleteOne({ _id: userId });
    return result.deletedCount > 0;
  }

  async updateUser(userId: string, updates: Partial<IUser>): Promise<IUser | null> {
    // Excluir campos que no se deben actualizar
    delete updates.email;
    delete updates.password;
    
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true, projection: { password: 0 } }
    );
    
    return user;
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<boolean> {
    const user = await User.findById(userId);
    if (!user) return false;

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) return false;

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return true;
  }

  async cleanupExpiredSessions(): Promise<number> {
    const result = await Session.deleteMany({
      expiresAt: { $lt: new Date() }
    });
    return result.deletedCount;
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email });
  }

  async getUserById(userId: string): Promise<IUser | null> {
    return User.findById(userId, { password: 0 });
  }
}