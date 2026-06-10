import { BadgeCheck, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

export function Experience() {
  return (
    <section id="experience" className="py-stack-lg bg-surface-container-lowest overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="md:col-span-7 relative"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden relative z-10 shadow-2xl">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqOFWm-LW9UtLu02-jRTxMJpgiqYO-kYxTgucxzL02sQO8ggrWaHkjhZ6HB4nnD28j4VqN6ixuj3EY7Y-fnH8Ib98cwbfnQcRRFF3N8FBnnqdXt8m2j-YNQnMDC19V-GIVlZGOhz5yIUoW43UbZNGrdoRVLgW66M5A1OhT3CfrCIh2pH18Ktq7L0QD5KG_ycZKMLsU9pmImJYzcjrS0ezXS_vQ3vtpEA-VmRfkEGwm8PzlipOSV8qGNszQMzNYoyViN8KHRZBcP6o" 
              alt="Reception and relaxation lounge at YB Cocoon in Lekki" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl z-0"></div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="md:col-span-5 space-y-stack-md md:pl-stack-lg mt-8 md:mt-0"
        >
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">The Soul of Stillness</span>
          <h2 className="font-display-lg text-display-lg leading-tight">A Sanctuary Built for Lagos Professionals.</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            At YB Cocoon, we understand the weight of the city. Our space is meticulously curated to detach you from the noise. From the moment you enter, calming aromas of Nigerian botanicals and therapeutic stillness greet you.
          </p>
          
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <BadgeCheck className="text-secondary w-6 h-6 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg mb-1">Expert Therapists</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">Highly trained specialists in pressure point therapy and muscle relief.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <Coffee className="text-secondary w-6 h-6 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg mb-1">Signature Refreshments</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">Complementary post-treatment herbal teas and botanical-infused water.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
