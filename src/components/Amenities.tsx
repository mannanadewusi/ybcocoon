import { CreditCard, Nfc, Home, Droplets, CalendarRange } from 'lucide-react';

export function Amenities() {
  const items = [
    { icon: CreditCard, text: "Card Payments" },
    { icon: Nfc, text: "NFC Enabled" },
    { icon: Home, text: "On-site services" },
    { icon: Droplets, text: "Restroom" },
    { icon: CalendarRange, text: "Appointment Only" },
  ];

  return (
    <section className="py-stack-md bg-surface-container-low border-b border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-wrap justify-center gap-8 md:gap-stack-md text-center">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-3 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 w-[120px]">
                <Icon className="text-primary w-8 h-8" />
                <p className="text-[10px] font-label-caps uppercase tracking-wider">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
