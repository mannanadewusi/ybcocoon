import { Leaf, Hand, ShieldCheck, MapPin } from 'lucide-react';

export function TrustBar() {
  return (
    <section className="bg-surface-container-low py-stack-md border-b border-secondary/10">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
        
        <div className="flex flex-col items-center gap-2">
          <Leaf className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">All-Organic Botanicals</span>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <Hand className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">Personalized Pressure</span>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <ShieldCheck className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">Allergy-Safe Screening</span>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <MapPin className="text-secondary w-8 h-8" />
          <span className="font-label-caps text-label-caps text-on-surface-variant">Lekki Phase 1 Premium Oasis</span>
        </div>

      </div>
    </section>
  );
}
