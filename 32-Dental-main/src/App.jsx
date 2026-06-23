import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Common Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Home Page Components
import Hero from './components/Hero';
import AboutUs from './components/About';
import Treatments from './components/Treatments';

// Treatment Detail Components
import Benefits from './components/Benefits';
import Steps from './components/Steps';
import FaqAccordion from './components/FaqAccordion';

// Treatment Detail Page
import TreatmentDetail from './components/TreatmentDetail';
import RecoverySection from './components/RecoverySection';
import EyeHealthMaintenance from './components/EyeHealthMaintenance';
import Gallery from './components/Gallery';
import ScrollToTop from './components/ScrollToTop';
import AppointmentModal from './components/AppointmentModal';

const App = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* Home Route */}
        <Route
          path="/"
          element={
            <>
              <Hero onBookAppointment={() => setIsBookingOpen(true)} />
              <Treatments />
              <EyeHealthMaintenance />
              <AboutUs />
              <Gallery />
            </>
          }
        />

        {/* Treatment Detail Page */}
        <Route
          path="/treatment/:id"
          element={
            <>
              <TreatmentDetail />
              <Benefits />
              <Steps />
              <RecoverySection />
              <FaqAccordion />
            </>
          }
        />
      </Routes>
      <Footer />
      <AppointmentModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </Router>
  );
};

export default App;
