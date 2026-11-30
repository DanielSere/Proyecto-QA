import { Permission } from '../../models/User';

export async function initializePermissions() {
  // Verificar si ya existen permisos
  const existingPermissions = await Permission.countDocuments();
  if (existingPermissions > 0) {
    console.log('Permisos ya inicializados');
    return;
  }

  const permissions = [
    // Permisos para gerencia
    {
      role: 'gerencia',
      resource: 'prediction',
      actions: ['read', 'write', 'manage'],
    },
    {
      role: 'gerencia',
      resource: 'users',
      actions: ['read', 'write', 'delete', 'manage'],
    },
    {
      role: 'gerencia',
      resource: 'parameters',
      actions: ['read', 'write', 'manage'],
    },
    {
      role: 'gerencia',
      resource: 'simulation',
      actions: ['read', 'write'],
    },
    {
      role: 'gerencia',
      resource: 'dashboard',
      actions: ['read', 'write', 'manage'],
    },
    {
      role: 'gerencia',
      resource: 'reports',
      actions: ['read', 'write', 'manage'],
    },
    
    // Permisos para ejecutivo
    {
      role: 'ejecutivo',
      resource: 'prediction',
      actions: ['read'],
    },
    {
      role: 'ejecutivo',
      resource: 'dashboard',
      actions: ['read'],
    }
  ];

  await Permission.insertMany(permissions);
  console.log('Permisos inicializados correctamente');
}