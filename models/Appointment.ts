import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAppointment extends Document {
  appointmentId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: mongoose.Types.ObjectId;
  doctorName: string;
  date: string;
  timeSlot: string;
  tokenNumber: number;
  consultationFee: number;
  status: 'booked' | 'completed' | 'cancelled' | 'rescheduled';
  paymentStatus: 'pending' | 'paid';
  createdAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>({
  appointmentId: { type: String, required: true, unique: true, index: true },
  patientName: { type: String, required: true },
  patientEmail: { type: String, required: true },
  patientPhone: { type: String, required: true },
  doctorId: { type: Schema.Types.ObjectId, ref: 'Doctor', required: true },
  doctorName: { type: String, required: true },
  date: { type: String, required: true, index: true },
  timeSlot: { type: String, required: true },
  tokenNumber: { type: Number, required: true },
  consultationFee: { type: Number, required: true },
  status: { type: String, enum: ['booked', 'completed', 'cancelled', 'rescheduled'], default: 'booked', index: true },
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'paid' },
}, { timestamps: true });

export const Appointment: Model<IAppointment> = mongoose.models.Appointment || mongoose.model<IAppointment>('Appointment', AppointmentSchema);
