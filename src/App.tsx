/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutAndTestimonialsSection } from './components/AboutAndTestimonialsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { BookingSection } from './components/BookingSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { ProductsAndTrainingSection } from './components/ProductsAndTrainingSection';
import { ServicesSection } from './components/ServicesSection';
import {
  BOOKING_LENGTH_OPTIONS,
  BOOKING_SERVICE_OPTIONS,
  type ServiceCategory,
} from './data/salonData';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('todos');
  const [selectedService, setSelectedService] = useState(
    BOOKING_SERVICE_OPTIONS[0].value
  );
  const [selectedLength, setSelectedLength] = useState(
    BOOKING_LENGTH_OPTIONS[1].value
  );

  const scrollToBooking = () => {
    const el = document.getElementById('agendar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTierForBooking = (
    serviceValue: string,
    lengthValue: string
  ) => {
    setSelectedService(serviceValue);
    setSelectedLength(lengthValue);
    scrollToBooking();
  };

  const handleBookTransformation = (serviceValue: string) => {
    setSelectedService(serviceValue);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Header />

      <main id="topo" className="flex-1 pb-24">
        <HeroSection />
        <ServicesSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          selectedServiceValue={selectedService}
          selectedLengthValue={selectedLength}
          onSelectTierForBooking={handleSelectTierForBooking}
        />
        <BeforeAfterSection onBookTransformation={handleBookTransformation} />
        <ProductsAndTrainingSection />
        <AboutAndTestimonialsSection />
        <BookingSection
          selectedService={selectedService}
          selectedLength={selectedLength}
          onServiceChange={setSelectedService}
          onLengthChange={setSelectedLength}
        />
        <LocationAndFooter />
      </main>
    </div>
  );
}
