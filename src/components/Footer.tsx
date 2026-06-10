import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="w-full py-stack-lg pb-32 md:pb-stack-lg bg-primary text-on-primary border-t border-secondary/20">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
      >
        
        <div className="sm:col-span-2 md:col-span-4 mb-8 md:mb-0">
          <div className="font-display-lg text-display-lg mb-4 tracking-tighter">YB Cocoon</div>
          <p className="font-body-md text-body-md text-on-primary/70 max-w-xs leading-relaxed">
            © {new Date().getFullYear()} YB Cocoon Day Spa Lekki. A sanctuary of therapeutic stillness for the modern professional.
          </p>
        </div>
        
        <div className="md:col-span-2 space-y-4 mb-8 md:mb-0">
          <h4 className="font-label-caps text-label-caps tracking-wider text-secondary">Quick Links</h4>
          <div className="flex flex-col gap-4">
            <a href="#" className="font-label-caps text-label-caps text-on-primary/70 hover:text-secondary transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="font-label-caps text-label-caps text-on-primary/70 hover:text-secondary transition-colors duration-300">Terms of Service</a>
            <a href="#" className="font-label-caps text-label-caps text-on-primary/70 hover:text-secondary transition-colors duration-300">Wellness Journal</a>
          </div>
        </div>
        
        <div className="md:col-span-2 space-y-4 mb-8 md:mb-0">
          <h4 className="font-label-caps text-label-caps tracking-wider text-secondary">Social</h4>
          <div className="flex flex-col gap-4">
            <a href="#" className="font-label-caps text-label-caps text-on-primary/70 hover:text-secondary transition-colors duration-300">Instagram: Ybcocoonspa</a>
            <a href="#" className="font-label-caps text-label-caps text-on-primary/70 hover:text-secondary transition-colors duration-300">Facebook: YBCocoonDaySpa</a>
            <a href="#" className="font-label-caps text-label-caps text-on-primary/70 hover:text-secondary transition-colors duration-300">WhatsApp: 0809 999 1526</a>
          </div>
        </div>
        
        <div className="sm:col-span-2 md:col-span-4">
          <h4 className="font-label-caps text-label-caps mb-4 tracking-wider text-secondary">Newsletter</h4>
          <p className="text-sm text-on-primary/70 mb-6 leading-relaxed">Subscribe for monthly wellness tips and exclusive offers.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-on-primary/10 px-4 py-3 rounded-full border border-outline-variant/30 focus:ring-1 focus:ring-secondary focus:outline-none w-full text-sm transition-all text-on-primary placeholder-on-primary/40"
            />
            <button 
              onClick={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}
              className="bg-secondary hover:bg-secondary/90 text-on-secondary px-8 py-3 rounded-full text-xs font-bold uppercase transition-colors"
            >
              Join
            </button>
          </div>
        </div>
        
      </motion.div>
    </footer>
  );
}
