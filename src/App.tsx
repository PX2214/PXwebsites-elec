/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import ServiceAreas from './components/ServiceAreas';
import Emergency from './components/Emergency';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyActions from './components/StickyActions';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <Projects />
        <Reviews />
        <ServiceAreas />
        <Emergency />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyActions />
    </div>
  );
}
