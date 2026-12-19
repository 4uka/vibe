import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceGallery } from './components/ServiceGallery';
import { AboutBrand } from './components/AboutBrand';
import { PricingSection } from './components/PricingSection';
import { MembershipSection } from './components/MembershipSection';
import { ProcessAndCare } from './components/ProcessAndCare';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<number | undefined>(undefined);

  const handleOpenBooking = (serviceLabel = '', dikidiServiceId?: number) => {
    setSelectedService(serviceLabel);
    setSelectedServiceId(dikidiServiceId);
    setBookingOpen(true);
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServiceGallery onOpenBooking={handleOpenBooking} />
        <AboutBrand />
        <PricingSection onOpenBooking={handleOpenBooking} />
        <MembershipSection onOpenBooking={handleOpenBooking} />
        <ProcessAndCare />
        <ReviewsAndFaq />
        <ContactsSection />
      </main>
      <Footer />
      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        dikidiServiceId={selectedServiceId}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}

export default App;
