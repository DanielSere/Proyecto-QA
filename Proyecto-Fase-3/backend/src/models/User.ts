// import { ObjectId } from 'mongodb';

// export interface User {
//   _id?: ObjectId;
//   username: string;
//   password: string; // hash
//   email: string;
//   role: 'gerencia' | 'ejecutivo';
//   createdAt: Date;
//   updatedAt: Date;
// }

// export interface Permission {
//   _id?: ObjectId;
//   role: string;
//   resource: string;
//   actions: string[]; // ['read', 'write', 'delete', 'manage']
//   createdAt: Date;
// }


// import { ObjectId } from 'mongodb';

// export interface User {
//   _id?: ObjectId;
//   email: string;
//   password: string;
//   role: 'gerencia' | 'ejecutivo';
//   createdAt: Date;
//   updatedAt: Date;
//   lastLogin?: Date;
//   isActive: boolean;
// }

// export interface Permission {
//   _id?: ObjectId;
//   role: string;
//   resource: string;
//   actions: string[];
//   createdAt: Date;
// }

// export interface Session {
//   _id?: ObjectId;
//   userId: ObjectId;
//   email: string;
//   role: string;
//   createdAt: Date;
//   expiresAt: Date;
//   isActive: boolean;
// }




import mongoose, { Schema, Document, Model } from 'mongoose';

// Interfaz para User
export interface IUser extends Document {
  email: string;
  password: string;
  role: 'gerencia' | 'ejecutivo';
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  isActive: boolean;
}

// Interfaz para Permission
export interface IPermission extends Document {
  role: string;
  resource: string;
  actions: string[];
  createdAt: Date;
}

// Interfaz para Session
export interface ISession extends Document {
  userId: mongoose.Types.ObjectId;
  email: string;
  role: string;
  createdAt: Date;
  expiresAt: Date;
  isActive: boolean;
}

// Esquema de User
const UserSchema: Schema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true,
    enum: ['gerencia', 'ejecutivo'],
    default: 'ejecutivo'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Esquema de Permission
const PermissionSchema: Schema = new Schema({
  role: {
    type: String,
    required: true
  },
  resource: {
    type: String,
    required: true
  },
  actions: {
    type: [String],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Esquema de Session
const SessionSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  email: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Middleware para actualizar updatedAt
UserSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Crear modelos
export const User: Model<IUser> = mongoose.model<IUser>('User', UserSchema);
export const Permission: Model<IPermission> = mongoose.model<IPermission>('Permission', PermissionSchema);
export const Session: Model<ISession> = mongoose.model<ISession>('Session', SessionSchema);