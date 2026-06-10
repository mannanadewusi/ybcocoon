import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz0zMmq13WdLO-Lqoz1Fjx64OcgX49wst0ygp6yEM2amZ94hnEyCv9Vo-XyofWdy9nXKZ-vpK-eP16qGCHNGHIFbqp6D4ULlNSmM1DurMws1O_YPE57p90GR2j-yCoyaEzf3pbYO8PCsagcm-P1YQWhOnVacfzZeHZxlvydSJW03VPUFLSMmgEQeIAaaCvebJGdiUxZ0R33M1SeE4ieaN6RgHiNSx83cgSBYq_iLXUNtwDyaCXaRDdwTE3OD8qkPGdcWjNYU9s1S8" 
          alt="A luxurious, cinematic interior of a high-end spa massage room in Lekki, Lagos." 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/40"></div>
      </div>
      
      <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-on-primary">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-stack-md leading-tight">
            Escape the Lagos Stress.<br/>Enter a Cocoon of Therapeutic Stillness.
          </h1>
          <p className="font-body-lg text-body-lg mb-stack-lg text-surface/90 max-w-xl">
            Premium urban wellness for high-income professionals in the heart of Lekki. 
            Reclaim your peace in an sanctuary designed for total restoration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
              className="glowing-btn bg-secondary text-on-secondary px-8 py-4 rounded-full font-label-caps text-label-caps flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              Book on WhatsApp
            </button>
            <button 
              onClick={() => document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-surface/30 backdrop-blur-sm hover:bg-surface/10 px-8 py-4 rounded-full font-label-caps text-label-caps transition-all w-full sm:w-auto"
            >
              Explore Services
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
