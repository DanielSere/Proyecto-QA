import { describe, expect, it } from 'vitest';
import { User } from '../../src/models/User';

describe('RF-6 | Modelo de usuario', () => {
  it('RF6-UT-01: acepta un usuario con los campos obligatorios y rol gerencia', () => {
    const user = new User({
      email: 'GERENCIA@BANCO.COM ',
      password: 'hash-de-prueba',
      role: 'gerencia'
    });

    const error = user.validateSync();
    expect(error).toBeUndefined();
    expect(user.email).toBe('gerencia@banco.com');
  });

  it('RF6-UT-02: acepta un usuario con rol ejecutivo', () => {
    const user = new User({
      email: 'ejecutivo@banco.com',
      password: 'hash-de-prueba',
      role: 'ejecutivo'
    });

    expect(user.validateSync()).toBeUndefined();
  });

  it('RF6-UT-03: rechaza un rol que no pertenece a los valores permitidos', () => {
    const user = new User({
      email: 'otro@banco.com',
      password: 'hash-de-prueba',
      role: 'administrador' as any
    });

    const error = user.validateSync();
    expect(error?.errors.role).toBeDefined();
  });

  it('RF6-UT-04: rechaza un usuario sin correo o contraseña', () => {
    const user = new User({ role: 'ejecutivo' });
    const error = user.validateSync();

    expect(error?.errors.email).toBeDefined();
    expect(error?.errors.password).toBeDefined();
  });
});
