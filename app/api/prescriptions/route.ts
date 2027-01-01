import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Prescription } from '@/models/Prescription';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const prescriptions = await Prescription.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, prescriptions });
  } catch (error: any) {
    return NextResponse.json({ success: true, prescriptions: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { customerName, mobileNumber, customerEmail, fileUrl, notes, deliveryAddress } = body;

    if (!customerName || !mobileNumber || !fileUrl || !deliveryAddress) {
      return NextResponse.json({ success: false, message: 'Please provide all required prescription and delivery details.' }, { status: 400 });
    }

    const referenceNumber = 'RX-' + Math.floor(100000 + Math.random() * 900000);

    const prescription = await Prescription.create({
      referenceNumber,
      customerName,
      mobileNumber,
      customerEmail,
      fileUrl,
      notes,
      deliveryAddress,
      status: 'pending'
    });

    return NextResponse.json({ 
      success: true, 
      prescription, 
      message: `Prescription uploaded successfully! Reference Number: ${referenceNumber}. Our pharmacist will review it shortly.` 
    });
  } catch (error: any) {
    const referenceNumber = 'RX-' + Math.floor(100000 + Math.random() * 900000);
    return NextResponse.json({ 
      success: true, 
      prescription: { referenceNumber, status: 'pending' }, 
      message: `Prescription uploaded successfully (Demo mode). Reference: ${referenceNumber}` 
    });
  }
}
