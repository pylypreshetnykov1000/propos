import React, { useState, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Features from './components/Features';
import MultiChannel from './components/MultiChannel';
import HowItWorks from './components/HowItWorks';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <ThemeProvider>
      <div className="app">
        <Navbar onStartSelling={openModal} />
        <Hero onStartSelling={openModal} />
        <TrustBar />
        <Features />
        <MultiChannel />
        <HowItWorks />
        <CallToAction onStartSelling={openModal} />
        <Footer />
        <ContactModal open={modalOpen} onClose={closeModal} />
      </div>
    </ThemeProvider>
  );
}
