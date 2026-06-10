import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Services } from './components/Services';
import { Experience } from './components/Experience';
import { Testimonials } from './components/Testimonials';
import { Booking } from './components/Booking';
import { Amenities } from './components/Amenities';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { MobileBookingBar } from './components/MobileBookingBar';

export default function App() {
  return (
    <div className="relative font-body-md text-on-surface bg-surface min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Experience />
        <Testimonials />
        <Booking />
        <Amenities />
        <Location />
      </main>
      <Footer />
      <MobileBookingBar />
    </div>
  );
}
