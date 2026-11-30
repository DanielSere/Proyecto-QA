import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from '../../src/services/AuthService';
import { User, Permission } from '../../src/models/User';

afterEach(() => vi.restoreAllMocks());

describe('RF-6 | AuthService', () => {
  it('RF6-UT-05: devuelve true cuando el rol tiene el permiso solicitado', async () => {
    vi.spyOn(Permission, 'findOne').mockReturnValue(
      Promise.resolve({ actions: ['read', 'manage'] } as any) as any
    );

    const result = await new AuthService().hasPermission('gerencia', 'users', 'manage');

    expect(result).toBe(true);
    expect(Permission.findOne).toHaveBeenCalledWith({ role: 'gerencia', resource: 'users' });
  });

  it('RF6-UT-06: devuelve false cuando el permiso no existe o la acción no está permitida', async () => {
    vi.spyOn(Permission, 'findOne').mockReturnValue(
      Promise.resolve({ actions: ['read'] } as any) as any
    );

    const result = await new AuthService().hasPermission('ejecutivo', 'users', 'manage');
    expect(result).toBe(false);
  });

  it('RF6-UT-07: lista usuarios excluyendo el campo password', async () => {
    const users = [{ email: 'user@banco.com', role: 'ejecutivo' }];
    vi.spyOn(User, 'find').mockReturnValue(Promise.resolve(users) as any);

    const result = await new AuthService().listUsers();

    expect(result).toEqual(users);
    expect(User.find).toHaveBeenCalledWith({}, { password: 0 });
  });

  it('RF6-UT-08: devuelve true al eliminar un usuario existente', async () => {
    vi.spyOn(User, 'deleteOne').mockReturnValue(
      Promise.resolve({ deletedCount: 1 } as any) as any
    );

    const result = await new AuthService().deleteUser('user-id');

    expect(result).toBe(true);
    expect(User.deleteOne).toHaveBeenCalledWith({ _id: 'user-id' });
  });

  it('RF6-UT-09: rechaza crear un usuario si el correo ya está registrado', async () => {
    vi.spyOn(User, 'findOne').mockReturnValue(
      Promise.resolve({ email: 'existente@banco.com' } as any) as any
    );

    await expect(
      new AuthService().createUser('existente@banco.com', 'password123', 'ejecutivo')
    ).rejects.toThrow('El email ya está registrado');
  });
});
