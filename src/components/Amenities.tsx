import { CreditCard, Nfc, Home, Droplets, CalendarRange } from 'lucide-react';
import { motion } from 'motion/react';

export function Amenities() {
  const items = [
    { icon: CreditCard, text: "Card Payments" },
    { icon: Nfc, text: "NFC Enabled" },
    { icon: Home, text: "On-site services" },
    { icon: Droplets, text: "Restroom" },
    { icon: CalendarRange, text: "Appointment Only" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <section className="py-stack-md bg-surface-container-low border-b border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap justify-center gap-8 md:gap-stack-md text-center"
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div variants={itemVariants} key={i} className="flex flex-col items-center gap-3 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 w-[120px]">
                <Icon className="text-primary w-8 h-8" />
                <p className="text-[10px] font-label-caps uppercase tracking-wider">{item.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
