import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Features from './components/Features';
import MultiChannel from './components/MultiChannel';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Navbar />
        <Hero />
        <TrustBar />
        <Features />
        <MultiChannel />
        <CallToAction />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
