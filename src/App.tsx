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
import { DikidiWidgetModal } from './components/DikidiWidgetModal';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<number | undefined>(undefined);

  const [dikidiOpen, setDikidiOpen] = useState(false);
  const [dikidiServiceId, setDikidiServiceId] = useState<number | undefined>(undefined);
  const [dikidiServiceLabel, setDikidiServiceLabel] = useState('');

  const handleOpenBooking = (serviceLabel = '', serviceId?: number) => {
    setSelectedService(serviceLabel);
    setSelectedServiceId(serviceId);
    setBookingOpen(true);
  };

  const handleOpenDikidi = (serviceId?: number, serviceLabel = '') => {
    setBookingOpen(false);
    setDikidiServiceId(serviceId);
    setDikidiServiceLabel(serviceLabel);
    setDikidiOpen(true);
  };

  return (
    <>
      <Header onOpenDikidi={() => handleOpenDikidi()} />
      <main>
        <Hero onOpenDikidi={() => handleOpenDikidi()} />
        <ServiceGallery onOpenBooking={handleOpenBooking} />
        <AboutBrand />
        <PricingSection
          onOpenBooking={handleOpenBooking}
          onOpenDikidi={() => handleOpenDikidi()}
        />
        <MembershipSection onOpenBooking={handleOpenBooking} />
        <ProcessAndCare />
        <ReviewsAndFaq />
        <ContactsSection onOpenDikidi={() => handleOpenDikidi()} />
      </main>
      <Footer onOpenDikidi={() => handleOpenDikidi()} />
      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        dikidiServiceId={selectedServiceId}
        onOpenDikidi={handleOpenDikidi}
        onClose={() => setBookingOpen(false)}
      />
      <DikidiWidgetModal
        isOpen={dikidiOpen}
        serviceId={dikidiServiceId}
        serviceLabel={dikidiServiceLabel}
        onClose={() => setDikidiOpen(false)}
      />
    </>
  );
}

export default App;
