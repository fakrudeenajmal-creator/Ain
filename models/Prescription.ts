import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPrescription extends Document {
  referenceNumber: string;
  customerName: string;
  mobileNumber: string;
  customerEmail?: string;
  fileUrl: string;
  notes?: string;
  deliveryAddress: string;
  status: 'pending' | 'approved' | 'rejected';
  pharmacistNotes?: string;
  reviewedBy?: string;
  createdAt: Date;
}

const PrescriptionSchema = new Schema<IPrescription>({
  referenceNumber: { type: String, required: true, unique: true, index: true },
  customerName: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  customerEmail: { type: String },
  fileUrl: { type: String, required: true },
  notes: { type: String },
  deliveryAddress: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
  pharmacistNotes: { type: String },
  reviewedBy: { type: String },
}, { timestamps: true });

export const Prescription: Model<IPrescription> = mongoose.models.Prescription || mongoose.model<IPrescription>('Prescription', PrescriptionSchema);
