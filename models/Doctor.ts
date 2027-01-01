import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDoctor extends Document {
  name: string;
  qualifications: string;
  speciality: string;
  experienceYears: number;
  consultationFee: number;
  photoUrl: string;
  bio: string;
  isAvailableToday: boolean;
  availableDays: string[];
  schedule: {
    shift: 'morning' | 'evening';
    startTime: string;
    endTime: string;
  }[];
  createdAt: Date;
}

const DoctorSchema = new Schema<IDoctor>({
  name: { type: String, required: true, index: true },
  qualifications: { type: String, required: true },
  speciality: { type: String, required: true, index: true },
  experienceYears: { type: Number, required: true },
  consultationFee: { type: Number, required: true },
  photoUrl: { type: String, required: true },
  bio: { type: String, required: true },
  isAvailableToday: { type: Boolean, default: true },
  availableDays: [{ type: String }],
  schedule: [{
    shift: { type: String, enum: ['morning', 'evening'] },
    startTime: String,
    endTime: String
  }],
}, { timestamps: true });

export const Doctor: Model<IDoctor> = mongoose.models.Doctor || mongoose.model<IDoctor>('Doctor', DoctorSchema);
