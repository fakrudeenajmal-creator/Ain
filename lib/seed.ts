import connectDB from './mongodb';
import { User } from '@/models/User';
import { Medicine } from '@/models/Medicine';
import { Doctor } from '@/models/Doctor';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  try {
    await connectDB();

    const adminExists = await User.findOne({ email: 'admin@cityclinic.com' });
    if (!adminExists) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      
      // Seed Super Admin
      await User.create({
        name: 'Bakrudeen Alavudeen (Super Admin)',
        email: 'admin@cityclinic.com',
        passwordHash,
        role: 'super_admin',
        phone: '+91 8438678498',
        addresses: [{ title: 'Main Clinic', street: 'Dindigul Main Road, Chokkalingapuram, Melur Taluk', pincode: '625103', city: 'Madurai', isDefault: true }]
      });

      // Seed Pharmacist
      const pharmacistHash = await bcrypt.hash('pharmacy123', 10);
      await User.create({
        name: 'Senthil Nathan (Chief Pharmacist)',
        email: 'pharmacist@cityrx.com',
        passwordHash: pharmacistHash,
        role: 'pharmacist',
        phone: '+91 8438678498',
        addresses: [{ title: 'City Pharmacy', street: 'Dindigul Main Road, Chokkalingapuram', pincode: '625103', city: 'Madurai', isDefault: true }]
      });

      // Seed Clinic Admin
      const clinicAdminHash = await bcrypt.hash('clinic123', 10);
      await User.create({
        name: 'Priya Sundaram (Clinic Manager)',
        email: 'clinic@cityclinic.com',
        passwordHash: clinicAdminHash,
        role: 'clinic_admin',
        phone: '+91 8438678498',
        addresses: [{ title: 'City Clinic', street: 'Dindigul Main Road, Chokkalingapuram', pincode: '625103', city: 'Madurai', isDefault: true }]
      });

      // Seed Delivery Staff
      const deliveryHash = await bcrypt.hash('delivery123', 10);
      await User.create({
        name: 'Karthik Raja (Delivery Partner)',
        email: 'delivery@cityrx.com',
        passwordHash: deliveryHash,
        role: 'delivery_staff',
        phone: '+91 8438678498',
        addresses: [{ title: 'Dispatch Hub', street: 'Chokkalingapuram, Melur', pincode: '625103', city: 'Madurai', isDefault: true }]
      });

      // Seed Customer
      const customerHash = await bcrypt.hash('customer123', 10);
      await User.create({
        name: 'Anand Kumar',
        email: 'customer@gmail.com',
        passwordHash: customerHash,
        role: 'customer',
        phone: '+91 8438678498',
        addresses: [{ title: 'Home', street: 'Chokkalingapuram 1st Street', landmark: 'Near Bus Stand', pincode: '625103', city: 'Madurai', isDefault: true }]
      });

      console.log('Seeded users successfully.');
    }

    // Seed Doctors
    const doctorCount = await Doctor.countDocuments();
    if (doctorCount === 0) {
      await Doctor.create([
        {
          name: 'Dr. A. K. Sundaram, MD, DM',
          qualifications: 'MBBS, MD (General Medicine), DM (Cardiology)',
          speciality: 'Cardiologist',
          experienceYears: 18,
          consultationFee: 800,
          photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
          bio: 'Senior Interventional Cardiologist with extensive expertise in preventive cardiology and heart failure management.',
          isAvailableToday: true,
          availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          schedule: [
            { shift: 'morning', startTime: '09:00 AM', endTime: '01:00 PM' },
            { shift: 'evening', startTime: '05:00 PM', endTime: '08:00 PM' }
          ]
        },
        {
          name: 'Dr. Meenakshi Raman, MS, MCh',
          qualifications: 'MBBS, MS (General Surgery), MCh (Pediatric Surgery)',
          speciality: 'Pediatrician',
          experienceYears: 14,
          consultationFee: 700,
          photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
          bio: 'Dedicated pediatric specialist focused on child wellness, neonatal care, and adolescent immunization.',
          isAvailableToday: true,
          availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
          schedule: [
            { shift: 'morning', startTime: '10:00 AM', endTime: '01:00 PM' },
            { shift: 'evening', startTime: '05:30 PM', endTime: '09:00 PM' }
          ]
        },
        {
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
        },
        {
          name: 'Dr. Ananya Sharma, MD',
          qualifications: 'MBBS, MD (Dermatology & Venereology)',
          speciality: 'Dermatologist',
          experienceYears: 10,
          consultationFee: 650,
          photoUrl: 'https://images.unsplash.com/photo-1594824813575-2964e52541a7?auto=format&fit=crop&q=80&w=400',
          bio: 'Specialized in clinical and aesthetic dermatology, acne treatments, hair restoration, and laser procedures.',
          isAvailableToday: true,
          availableDays: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
          schedule: [
            { shift: 'morning', startTime: '09:00 AM', endTime: '12:30 PM' },
            { shift: 'evening', startTime: '05:00 PM', endTime: '08:30 PM' }
          ]
        }
      ]);
      console.log('Seeded doctors successfully.');
    }

    // Seed Medicines
    const medicineCount = await Medicine.countDocuments();
    if (medicineCount === 0) {
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 2);

      await Medicine.create([
        {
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
          expiryDate: futureDate
        },
        {
          name: 'Azithromycin 500mg Tablet',
          category: 'Antibiotics',
          price: 125.00,
          discountPrice: 110.00,
          stock: 120,
          isPrescriptionRequired: true,
          image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=400',
          description: 'Broad-spectrum antibiotic prescribed for bacterial respiratory infections, throat, and ear infections.',
          dosage: '1 tablet daily for 3 to 5 days as prescribed',
          manufacturer: 'Cipla Ltd',
          batchNumber: 'AZI9821B',
          expiryDate: futureDate
        },
        {
          name: 'Amoxicillin & Potassium Clavulanate 625mg',
          category: 'Antibiotics',
          price: 210.00,
          discountPrice: 185.00,
          stock: 85,
          isPrescriptionRequired: true,
          image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&q=80&w=400',
          description: 'Augmentin 625 Duo tablet for stubborn bacterial infections of the lungs, sinuses, and dental abscesses.',
          dosage: '1 tablet twice daily after meals',
          manufacturer: 'GlaxoSmithKline Pharmaceuticals',
          batchNumber: 'AUG625C',
          expiryDate: futureDate
        },
        {
          name: 'Pantoprazole 40mg Gastro-Resistant',
          category: 'Gastric & Digestion',
          price: 145.00,
          discountPrice: 130.00,
          stock: 300,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400',
          description: 'Proton pump inhibitor used to treat acid reflux, GERD, gastric ulcers, and indigestion.',
          dosage: '1 tablet empty stomach in the morning',
          manufacturer: 'Sun Pharmaceutical Industries',
          batchNumber: 'PAN40D',
          expiryDate: futureDate
        },
        {
          name: 'Metformin Hydrochloride 500mg (Glycomet)',
          category: 'Diabetes Care',
          price: 52.00,
          discountPrice: 48.00,
          stock: 240,
          isPrescriptionRequired: true,
          image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=400',
          description: 'First-line medication for the treatment of type 2 diabetes, helping control blood glucose levels.',
          dosage: 'As prescribed by physician after meals',
          manufacturer: 'USV Private Limited',
          batchNumber: 'GLY500E',
          expiryDate: futureDate
        },
        {
          name: 'Multivitamin & Ginseng Capsules (Becadexamin)',
          category: 'Wellness & Immunity',
          price: 45.00,
          discountPrice: 40.00,
          stock: 500,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&q=80&w=400',
          description: 'Comprehensive multivitamin, multimineral and antioxidant formula for vitality, stamina, and immune support.',
          dosage: '1 capsule daily after breakfast',
          manufacturer: 'Pfizer Ltd',
          batchNumber: 'BEC100F',
          expiryDate: futureDate
        },
        {
          name: 'Cetirizine 10mg Allergy Relief',
          category: 'Allergy & Cold',
          price: 24.00,
          discountPrice: 20.00,
          stock: 400,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400',
          description: 'Non-drowsy antihistamine for allergic rhinitis, watery eyes, sneezing, and skin hives.',
          dosage: '1 tablet daily at bedtime',
          manufacturer: 'Dr. Reddy Laboratories',
          batchNumber: 'CET10G',
          expiryDate: futureDate
        },
        {
          name: 'Digital Blood Pressure Monitor (Omron HEM-7120)',
          category: 'Medical Devices',
          price: 2250.00,
          discountPrice: 1999.00,
          stock: 45,
          isPrescriptionRequired: false,
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400',
          description: 'Clinically validated automatic upper arm blood pressure monitor with hypertension indicator and body movement detection.',
          dosage: 'Use as per manual instructions',
          manufacturer: 'Omron Healthcare',
          batchNumber: 'OMR7120H',
          expiryDate: futureDate
        }
      ]);
      console.log('Seeded medicines successfully.');
    }
  } catch (error) {
    console.error('Database seeding notice:', error);
  }
}
