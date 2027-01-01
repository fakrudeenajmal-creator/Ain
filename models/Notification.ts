import mongoose, { Schema, Document, Model } from 'mongoose';

export interface INotification extends Document {
  userId?: mongoose.Types.ObjectId;
  recipientEmail?: string;
  title: string;
  message: string;
  type: 'order' | 'prescription' | 'appointment' | 'system';
  isRead: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  recipientEmail: { type: String, index: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['order', 'prescription', 'appointment', 'system'], default: 'system' },
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

export const Notification: Model<INotification> = mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
