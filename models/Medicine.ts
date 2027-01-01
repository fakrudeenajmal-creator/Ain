import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMedicine extends Document {
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  stock: number;
  isPrescriptionRequired: boolean;
  image: string;
  description: string;
  dosage: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: Date;
  createdAt: Date;
}

const MedicineSchema = new Schema<IMedicine>({
  name: { type: String, required: true, index: true },
  category: { type: String, required: true, index: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  stock: { type: Number, required: true, default: 100 },
  isPrescriptionRequired: { type: Boolean, default: false },
  image: { type: String, required: true },
  description: { type: String, required: true },
  dosage: { type: String, required: true },
  manufacturer: { type: String, required: true },
  batchNumber: { type: String, required: true },
  expiryDate: { type: Date, required: true },
}, { timestamps: true });

export const Medicine: Model<IMedicine> = mongoose.models.Medicine || mongoose.model<IMedicine>('Medicine', MedicineSchema);
