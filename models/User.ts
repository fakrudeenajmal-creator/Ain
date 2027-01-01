import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: 'super_admin' | 'pharmacy_owner' | 'pharmacist' | 'billing_staff' | 'clinic_admin' | 'doctor' | 'receptionist' | 'delivery_staff' | 'customer';
  phone: string;
  addresses: {
    title: string;
    street: string;
    landmark?: string;
    pincode: string;
    city: string;
    isDefault?: boolean;
  }[];
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  passwordHash: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['super_admin', 'pharmacy_owner', 'pharmacist', 'billing_staff', 'clinic_admin', 'doctor', 'receptionist', 'delivery_staff', 'customer'],
    default: 'customer',
    index: true
  },
  phone: { type: String, required: true },
  addresses: [{
    title: { type: String, default: 'Home' },
    street: String,
    landmark: String,
    pincode: String,
    city: { type: String, default: 'Chennai' },
    isDefault: { type: Boolean, default: false }
  }],
}, { timestamps: true });

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
