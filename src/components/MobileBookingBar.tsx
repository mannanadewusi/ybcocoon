export function MobileBookingBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md p-4 z-50 border-t border-secondary/10 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col">
        <span className="font-label-caps text-[10px] text-secondary tracking-widest leading-none mb-1">STARTS FROM</span>
        <span className="font-bold text-on-surface text-lg leading-none">₦20,000</span>
      </div>
      <button 
        onClick={() => { document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' }); }} 
        className="bg-secondary active:bg-secondary/80 text-on-secondary px-8 py-3 rounded-full font-label-caps text-label-caps transition-colors"
      >
        Book on WhatsApp
      </button>
    </div>
  );
}
