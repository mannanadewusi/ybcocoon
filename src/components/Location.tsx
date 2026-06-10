import { MapPin, Clock, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export function Location() {
  return (
    <section id="location" className="py-stack-lg bg-surface">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="order-2 md:order-1"
        >
          <div className="block h-[300px] md:h-[400px] bg-surface-container-high rounded-2xl overflow-hidden shadow-inner transition-all duration-700">
            <iframe 
              src="https://maps.google.com/maps?q=Periwinkle+Residences+Estate,+Freedom+Way,+Eti-Osa,+Lekki,+Lagos,+Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="YB Cocoon Day Spa Location"
            ></iframe>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="order-1 md:order-2 space-y-stack-md md:pl-stack-lg"
        >
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Find Your Peace</span>
          <h2 className="font-headline-md text-headline-md">In the Heart of Lekki</h2>
          
          <div className="space-y-6 text-on-surface-variant">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <MapPin className="text-secondary w-6 h-6 shrink-0" />
              <p className="leading-relaxed">Periwinkle Residences Estate, Freedom Way, Eti-Osa, Lekki, Lagos, Nigeria</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <Clock className="text-secondary w-6 h-6 shrink-0" />
              <p className="leading-relaxed">Mon - Sat: 9:00 AM - 8:00 PM<br/>Sun: 12:00 PM - 6:00 PM</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <Smartphone className="text-secondary w-6 h-6 shrink-0" />
              <p className="leading-relaxed">0809 999 1526<br/>social.ybcocoondayspa@gmail.com</p>
            </motion.div>
          </div>
          
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            href="https://maps.app.goo.gl/CQphyW2kSHse2yJq9" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-secondary hover:bg-secondary/90 text-on-secondary px-8 py-4 mt-4 rounded-full font-label-caps text-label-caps transition-colors"
          >
            Get Directions
          </motion.a>
        </motion.div>
        
      </div>
    </section>
  );
}
