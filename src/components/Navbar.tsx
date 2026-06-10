import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update active section based on scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    const sections = ['treatments', 'experience', 'reviews', 'location'];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  const getLinkClasses = (sectionId: string) => {
    const baseClasses = "font-label-caps text-label-caps transition-colors duration-500";
    return activeSection === sectionId 
      ? `${baseClasses} text-secondary dark:text-secondary-fixed-dim font-bold border-b-2 border-secondary` 
      : `${baseClasses} text-on-surface-variant hover:text-secondary`;
  };

  const getMobileLinkClasses = (sectionId: string) => {
    const baseClasses = "font-label-caps text-label-caps";
    return activeSection === sectionId 
      ? `${baseClasses} text-secondary font-bold` 
      : `${baseClasses} text-on-surface-variant`;
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 backdrop-blur-md border-b border-secondary/20
      ${isScrolled ? 'bg-surface-container-high/90 py-2 shadow-md dark:shadow-none' : 'bg-surface/90 py-4 shadow-sm dark:shadow-none'}
      ${mobileMenuOpen ? 'bg-surface/100' : ''}`}>
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg tracking-tighter text-primary dark:text-primary-fixed-dim relative z-50">
          YB Cocoon
        </div>
        
        <div className="hidden md:flex gap-8 items-center">
          <a href="#treatments" className={getLinkClasses('treatments')}>Treatments</a>
          <a href="#experience" className={getLinkClasses('experience')}>Experience</a>
          <a href="#reviews" className={getLinkClasses('reviews')}>Reviews</a>
          <a href="#location" className={getLinkClasses('location')}>Location</a>
          <button 
            onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-caps text-label-caps hover:opacity-80 transition-opacity duration-300"
          >
            Book Now
          </button>
        </div>
        
        <button 
          className="md:hidden text-primary relative z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-surface border-b border-outline-variant/20 shadow-xl transition-all duration-300 origin-top overflow-hidden ${mobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-margin-mobile py-6 flex flex-col gap-6">
          <a onClick={() => setMobileMenuOpen(false)} href="#treatments" className={getMobileLinkClasses('treatments')}>Treatments</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#experience" className={getMobileLinkClasses('experience')}>Experience</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#reviews" className={getMobileLinkClasses('reviews')}>Reviews</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#location" className={getMobileLinkClasses('location')}>Location</a>
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-primary text-on-primary px-6 py-4 mt-2 rounded-full font-label-caps text-label-caps w-full tracking-widest text-center"
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}
