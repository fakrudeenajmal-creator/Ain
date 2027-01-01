import type {Metadata} from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import LoginModal from '@/components/LoginModal';
import Sidebar from '@/components/Sidebar';
import AIChatAssistant from '@/components/AIChatAssistant';

export const metadata: Metadata = {
  title: 'CITY CLINIC + CITYRX PHARMACY | Comprehensive Healthcare Platform',
  description: 'Multi-speciality medical clinic and 24/7 online pharmacy with prescription upload, doctor appointments, home delivery, and secure digital records.',
  openGraph: {
    title: 'CITY CLINIC + CITYRX PHARMACY',
    description: 'Multi-speciality medical clinic and 24/7 online pharmacy with prescription upload, doctor appointments, home delivery, and secure digital records.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CITY CLINIC + CITYRX PHARMACY',
    description: 'Multi-speciality medical clinic and 24/7 online pharmacy.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-[#F4F5FC] text-slate-900 font-sans antialiased">
        <AppProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <LoginModal />
          <Sidebar />
          <AIChatAssistant />
        </AppProvider>
      </body>
    </html>
  );
}
