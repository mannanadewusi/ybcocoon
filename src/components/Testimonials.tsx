import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    { name: "Anita", initial: "A", quote: "Overall, I had a good experience. The atmosphere was incredibly soothing and exactly what I needed after a long week in the office." },
    { name: "Emeka Ulor", initial: "E", quote: "YB is a specialist in spa treatment. Their technique for deep tissue is unmatched in Lagos. I left feeling completely reborn." },
    { name: "Dennis Etiwe", initial: "D", quote: "They take being better seriously. The attention to detail from the scent of the towels to the pressure screening is professional." },
    { name: "Gift Onyinyechi", initial: "G", quote: "The best spa I have ever visited in Nigeria. Absolute luxury without the pretentiousness. Highly recommend for any professional." }
  ];

  return (
    <section id="reviews" className="py-stack-lg bg-surface relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        
        <div className="text-center mb-stack-lg">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Voices of Restoration</span>
          <h2 className="font-headline-md text-headline-md mt-2">What Our Clients Say</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {reviews.map((review, i) => (
            <div key={i} className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 flex flex-col justify-between">
              <div>
                  <div className="flex text-secondary mb-4 gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-secondary" />
                    ))}
                  </div>
                  <p className="italic text-on-surface-variant mb-6 text-sm">"{review.quote}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-bold text-on-secondary-container shrink-0">
                  {review.initial}
                </div>
                <div>
                  <p className="font-bold text-sm">{review.name}</p>
                  <p className="text-[10px] text-secondary font-label-caps">Verified Lekki Client</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
