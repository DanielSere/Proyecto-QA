import 'dotenv/config';
import mongoose from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, Permission, Session } from '../src/models/User';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable de entorno ${name}`);
  return value;
}

async function main() {
  const mongoUri = required('MONGODB_URI');
  const dbName = new URL(mongoUri).pathname.replace(/^\//, '').split('?')[0];
  if (dbName !== 'qa_system_test') {
    throw new Error(
      `Por seguridad, este script solo permite la base qa_system_test. Base recibida: ${dbName || '(sin nombre)'}`
    );
  }

  const managerEmail = required('QA_MANAGER_EMAIL').trim().toLowerCase();
  const managerPassword = required('QA_MANAGER_PASSWORD');
  const executiveEmail = required('QA_EXECUTIVE_EMAIL').trim().toLowerCase();
  const executivePassword = required('QA_EXECUTIVE_PASSWORD');

  await mongoose.connect(mongoUri);

  try {
    const users = [
      { email: managerEmail, password: managerPassword, role: 'gerencia' as const },
      { email: executiveEmail, password: executivePassword, role: 'ejecutivo' as const },
    ];

    for (const user of users) {
      const passwordHash = await bcrypt.hash(user.password, 10);
      await User.updateOne(
        { email: user.email },
        {
          $set: { password: passwordHash, role: user.role, isActive: true },
          $setOnInsert: { email: user.email },
        },
        { upsert: true, runValidators: true }
      );
    }

    await Permission.deleteMany({ role: { $in: ['gerencia', 'ejecutivo'] } });
    await Permission.insertMany([
      { role: 'gerencia', resource: 'users', actions: ['read', 'write', 'delete', 'manage'] },
      { role: 'gerencia', resource: 'dashboard', actions: ['read', 'write', 'manage'] },
      { role: 'gerencia', resource: 'reports', actions: ['read', 'write', 'manage'] },
      { role: 'ejecutivo', resource: 'dashboard', actions: ['read'] },
    ]);

    await Session.deleteMany({});
    console.log('Base qa_system_test preparada con cuentas y permisos sintéticos.');
    console.log('No se muestran ni registran las contraseñas.');
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((error) => {
  console.error('No fue posible preparar qa_system_test:', error.message);
  process.exitCode = 1;
});
