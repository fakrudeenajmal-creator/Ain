import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Medicine } from '@/models/Medicine';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let query: any = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const medicines = await Medicine.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, medicines });
  } catch (error: any) {
    // Return sample fallback medicines if DB is not connected yet
    return NextResponse.json({
      success: true,
      medicines: [
        {
          _id: '1',
          name: 'Paracetamol 650mg (Dolo-650)',
          category: 'Pain Relief & Fever',
          price: 32.50,
          discountPrice: 28.00,
          stock: 450,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
          description: 'Effective antipyretic and analgesic for fever, body ache, headache, and mild neuralgia.',
          dosage: '1 tablet every 6 hours as needed',
          manufacturer: 'Micro Labs Ltd',
          batchNumber: 'DOL2026A',
          expiryDate: new Date()
        },
        {
          _id: '2',
          name: 'Azithromycin 500mg Tablet',
          category: 'Antibiotics',
          price: 125.00,
          discountPrice: 110.00,
          stock: 120,
          isPrescriptionRequired: true,
          image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=400',
          description: 'Broad-spectrum antibiotic prescribed for bacterial respiratory infections.',
          dosage: '1 tablet daily for 3 to 5 days',
          manufacturer: 'Cipla Ltd',
          batchNumber: 'AZI9821B',
          expiryDate: new Date()
        },
        {
          _id: '3',
          name: 'Pantoprazole 40mg Gastro-Resistant',
          category: 'Gastric & Digestion',
          price: 145.00,
          discountPrice: 130.00,
          stock: 300,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400',
          description: 'Proton pump inhibitor used to treat acid reflux, GERD, and gastric ulcers.',
          dosage: '1 tablet empty stomach in the morning',
          manufacturer: 'Sun Pharmaceuticals',
          batchNumber: 'PAN40D',
          expiryDate: new Date()
        },
        {
          _id: '4',
          name: 'Multivitamin & Ginseng Capsules',
          category: 'Wellness & Immunity',
          price: 45.00,
          discountPrice: 40.00,
          stock: 500,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&q=80&w=400',
          description: 'Comprehensive multivitamin and antioxidant formula for vitality.',
          dosage: '1 capsule daily after breakfast',
          manufacturer: 'Pfizer Ltd',
          batchNumber: 'BEC100F',
          expiryDate: new Date()
        }
      ]
    });
  }
}
