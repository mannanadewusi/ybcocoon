export function Footer() {
  return (
    <footer className="w-full py-stack-lg pb-32 md:pb-stack-lg bg-surface-container-lowest dark:bg-tertiary-container border-t border-secondary/10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        
        <div className="sm:col-span-2 md:col-span-4 mb-8 md:mb-0">
          <div className="font-display-lg text-display-lg text-primary dark:text-primary-fixed-dim mb-4 tracking-tighter">YB Cocoon</div>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-on-tertiary-fixed-variant max-w-xs leading-relaxed">
            © 2024 YB Cocoon Day Spa Lekki. A sanctuary of therapeutic stillness for the modern professional.
          </p>
        </div>
        
        <div className="md:col-span-2 space-y-4 mb-8 md:mb-0">
          <h4 className="font-label-caps text-label-caps text-primary dark:text-primary-fixed tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-4">
            <a href="#" className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary transition-colors duration-300">Terms of Service</a>
            <a href="#" className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary transition-colors duration-300">Wellness Journal</a>
          </div>
        </div>
        
        <div className="md:col-span-2 space-y-4 mb-8 md:mb-0">
          <h4 className="font-label-caps text-label-caps text-primary dark:text-primary-fixed tracking-wider">Social</h4>
          <div className="flex flex-col gap-4">
            <a href="#" className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary transition-colors duration-300">Instagram: Ybcocoonspa</a>
            <a href="#" className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary transition-colors duration-300">Facebook: YBCocoonDaySpa</a>
            <a href="#" className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary transition-colors duration-300">WhatsApp: 0809 999 1526</a>
          </div>
        </div>
        
        <div className="sm:col-span-2 md:col-span-4">
          <h4 className="font-label-caps text-label-caps text-primary dark:text-primary-fixed mb-4 tracking-wider">Newsletter</h4>
          <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Subscribe for monthly wellness tips and exclusive offers.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-surface px-4 py-3 rounded-full border border-outline-variant focus:ring-1 focus:ring-secondary focus:outline-none w-full text-sm transition-all"
            />
            <button 
              onClick={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}
              className="bg-primary hover:bg-primary/90 text-on-primary px-8 py-3 rounded-full text-xs font-bold uppercase transition-colors"
            >
              Join
            </button>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
