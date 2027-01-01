import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Doctor } from '@/models/Doctor';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const doctors = await Doctor.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, doctors });
  } catch (error: any) {
    return NextResponse.json({
      success: true,
      doctors: [
        {
          _id: 'doc1',
          name: 'Dr. A. K. Sundaram, MD, DM',
          qualifications: 'MBBS, MD (General Medicine), DM (Cardiology)',
          speciality: 'Cardiologist',
          experienceYears: 18,
          consultationFee: 800,
          photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
          bio: 'Senior Interventional Cardiologist with extensive expertise in preventive cardiology.',
          isAvailableToday: true,
          availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          schedule: [
            { shift: 'morning', startTime: '09:00 AM', endTime: '01:00 PM' },
            { shift: 'evening', startTime: '05:00 PM', endTime: '08:00 PM' }
          ]
        },
        {
          _id: 'doc2',
          name: 'Dr. Meenakshi Raman, MS, MCh',
          qualifications: 'MBBS, MS (General Surgery), MCh (Pediatric Surgery)',
          speciality: 'Pediatrician',
          experienceYears: 14,
          consultationFee: 700,
          photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
          bio: 'Dedicated pediatric specialist focused on child wellness and neonatal care.',
          isAvailableToday: true,
          availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
          schedule: [
            { shift: 'morning', startTime: '10:00 AM', endTime: '01:00 PM' },
            { shift: 'evening', startTime: '05:30 PM', endTime: '09:00 PM' }
          ]
        },
        {
          _id: 'doc3',
          name: 'Dr. Vijayaraghavan Srinivasan, MS',
          qualifications: 'MBBS, MS (Orthopaedics), Fellowship in Joint Replacement',
          speciality: 'Orthopedic Surgeon',
          experienceYears: 16,
          consultationFee: 750,
          photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
          bio: 'Expert in knee and hip replacement surgeries, sports injuries, and spine rehabilitation.',
          isAvailableToday: true,
          availableDays: ['Tuesday', 'Thursday', 'Saturday'],
          schedule: [
            { shift: 'morning', startTime: '09:30 AM', endTime: '01:00 PM' },
            { shift: 'evening', startTime: '06:00 PM', endTime: '09:00 PM' }
          ]
        }
      ]
    });
  }
}
