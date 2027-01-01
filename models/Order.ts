import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrderItem {
  medicineId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface IOrder extends Document {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: IOrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  shippingAddress: {
    street: string;
    landmark?: string;
    pincode: string;
    city: string;
  };
  paymentMethod: 'razorpay' | 'cod' | 'upi';
  paymentStatus: 'pending' | 'paid' | 'failed';
  transactionId?: string;
  orderStatus: 'received' | 'prescription_review' | 'accepted' | 'packed' | 'dispatched' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryStaffId?: mongoose.Types.ObjectId;
  deliveryStaffName?: string;
  estimatedDeliveryTime: string;
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  orderId: { type: String, required: true, unique: true, index: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  items: [{
    medicineId: { type: Schema.Types.ObjectId, ref: 'Medicine', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, required: true }
  }],
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true, default: 40 },
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    street: { type: String, required: true },
    landmark: String,
    pincode: { type: String, required: true },
    city: { type: String, default: 'Chennai' }
  },
  paymentMethod: { type: String, enum: ['razorpay', 'cod', 'upi'], required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending', index: true },
  transactionId: { type: String },
  orderStatus: { 
    type: String, 
    enum: ['received', 'prescription_review', 'accepted', 'packed', 'dispatched', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'received',
    index: true
  },
  deliveryStaffId: { type: Schema.Types.ObjectId, ref: 'User' },
  deliveryStaffName: { type: String },
  estimatedDeliveryTime: { type: String, default: '45 mins - 1 hour' },
}, { timestamps: true });

export const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
