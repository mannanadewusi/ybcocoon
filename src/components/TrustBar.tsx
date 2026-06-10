import { Leaf, Hand, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function TrustBar() {
  return (
    <section className="bg-surface-container-low py-stack-md border-b border-secondary/10">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-gutter text-center"
      >
        
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-2">
          <Leaf className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">All-Organic Botanicals</span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-2">
          <Hand className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">Personalized Pressure</span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-2">
          <ShieldCheck className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">Allergy-Safe Screening</span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-2">
          <MapPin className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">Lekki Phase 1 Premium Oasis</span>
        </motion.div>

      </motion.div>
    </section>
  );
}
