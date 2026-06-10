import { CalendarCheck, Activity } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: 'Swedish Massage',
    date: '',
    allergies: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNum = "2348099991526";
    let message = `Hello YB Cocoon, I would like to book a session.%0A%0A`;
    if (formData.name) message += `*Name:* ${formData.name}%0A`;
    if (formData.phone) message += `*Phone:* ${formData.phone}%0A`;
    message += `*Treatment:* ${formData.treatment}%0A`;
    if (formData.date) message += `*Preferred Date:* ${formData.date}%0A`;
    if (formData.allergies) message += `*Note:* I have specific allergies or skin sensitivities.%0A`;
    
    window.open(`https://wa.me/${phoneNum}?text=${message}`, '_blank');
  };

  return (
    <section id="book" className="py-stack-lg bg-primary text-on-primary overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-stack-md leading-tight">Reserve Your Moment.</h2>
          <p className="font-body-lg text-body-lg text-surface/80 mb-stack-lg max-w-md">
            Schedule your session today. Our concierge will confirm your appointment instantly via WhatsApp.
            <span className="block mt-4 text-sm font-label-caps text-secondary tracking-widest uppercase">Appointment highly recommended</span>
          </p>
          
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <CalendarCheck className="text-secondary w-6 h-6" />
              </div>
              <p className="font-medium">Instant availability confirmation</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <Activity className="text-secondary w-6 h-6" />
              </div>
              <p className="font-medium">Personalized health screening</p>
            </motion.div>
            
            <a href="tel:08099991526" className="border border-surface/30 backdrop-blur-sm hover:bg-surface/10 px-8 py-4 rounded-full font-label-caps text-label-caps transition-all w-max mt-8 block">
              Call Now: 0809 999 1526
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-surface p-8 rounded-2xl shadow-2xl text-on-surface relative"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <label className="block">
                <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">Full Name</span>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ebuka Adams" 
                  className="block w-full border-0 border-b border-outline bg-transparent px-0 py-2 focus:ring-0 focus:border-secondary focus:outline-none transition-colors" 
                />
              </label>
              
              <label className="block mt-2">
                <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">Phone Number</span>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+234 ..." 
                  className="block w-full border-0 border-b border-outline bg-transparent px-0 py-2 focus:ring-0 focus:border-secondary focus:outline-none transition-colors" 
                />
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <label className="block">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">Select Treatment</span>
                  <select 
                    value={formData.treatment}
                    onChange={(e) => setFormData({...formData, treatment: e.target.value})}
                    className="block w-full border-0 border-b border-outline bg-transparent px-0 py-2 focus:ring-0 focus:border-secondary focus:outline-none transition-colors appearance-none outline-none"
                  >
                    <option>Swedish Massage</option>
                    <option>Deep Tissue</option>
                    <option>Hot Stone</option>
                    <option>Facials</option>
                    <option>Body Scrub</option>
                    <option>Glow Treatments</option>
                    <option>Couples Retreat</option>
                    <option>Corporate Stress Relief</option>
                    <option>Full-Day Experience</option>
                  </select>
                </label>
                <label className="block">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">Preferred Date</span>
                  <input 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="block w-full border-0 border-b border-outline bg-transparent px-0 py-2 focus:ring-0 focus:border-secondary focus:outline-none transition-colors" 
                  />
                </label>
              </div>
              
              <label className="flex items-center gap-3 py-3 mt-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={formData.allergies}
                  onChange={(e) => setFormData({...formData, allergies: e.target.checked})}
                  className="rounded border-outline text-secondary focus:ring-secondary w-4 h-4" 
                />
                <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">I have specific allergies or skin sensitivities</span>
              </label>
            </div>
            
            <button type="submit" className="w-full glowing-btn bg-secondary text-on-secondary py-4 rounded-full font-label-caps text-label-caps mt-8 flex items-center justify-center gap-2 transition-all">
              Confirm via WhatsApp
            </button>
          </form>
        </motion.div>
        
      </div>
    </section>
  );
}
