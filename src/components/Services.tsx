import { useState } from 'react';
import { Check, Leaf, Droplets, Sparkles, HeartHandshake, Briefcase, Sun } from 'lucide-react';
import { motion } from 'motion/react';

export function Services() {
  const [activeTab, setActiveTab] = useState<'massages' | 'skin' | 'packages'>('massages');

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="treatments" className="py-stack-lg bg-surface">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-stack-lg"
        >
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Our Sanctuary Menu</span>
          <h2 className="font-headline-md text-headline-md mt-2">Curated Therapeutic Journeys</h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-stack-lg border-b border-outline-variant/30">
          <div className="flex gap-8 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab('massages')}
              className={`py-4 font-label-caps text-label-caps whitespace-nowrap transition-colors ${activeTab === 'massages' ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant'}`}
            >
              Massages & Body Therapy
            </button>
            <button 
              onClick={() => setActiveTab('skin')}
              className={`py-4 font-label-caps text-label-caps whitespace-nowrap transition-colors ${activeTab === 'skin' ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant'}`}
            >
              Skin & Beauty
            </button>
            <button 
              onClick={() => setActiveTab('packages')}
              className={`py-4 font-label-caps text-label-caps whitespace-nowrap transition-colors ${activeTab === 'packages' ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant'}`}
            >
              Signature Packages
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'massages' && (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
          >
            {/* Swedish */}
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd0GW6f6fWuoOSqr-qQie3s0Tf36iJo9doRi3PlJ_z7ssEtqVskY5ztHdKuYNAtdDa5Sdcu7x1czy_nRa8DhQsrB_D8Pc7ykdS6qNjDMQSDHRPM8pqmcJESznTDocRGL9D1vZTUscLDP3qWBgqnykMvEoN9-C-yYEbtg9tSTNNhO5CGzjK7YmIIdTt3-q-J_X7PJj1tkafUN5xUgsK9YCicAk_-dTmfTVfxy3g4rSKhaj6eVRWK_alCHklkb1dA4C888ZGsMABaCs" 
                  alt="Swedish massage" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Swedish</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">60 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦20,000</p>
                
                <ul className="space-y-2 mb-6 text-on-surface-variant text-sm flex flex-col gap-1">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Improves circulation</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Relieves muscle tension</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Promotes deep relaxation</li>
                </ul>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>

            {/* Deep Tissue */}
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1BXMOplL_VxM8on8N2z4NvDwSkgf3A80FAzZTSbrJHVoqwsRe0JwLlgoJaEfLCxXbbOTB9vZ0nEVlTaRd80QshVso5AeBfUYvQ5IiioV4-Gj2p_A_eNXV4y4sQ9l8SzTzs3mm3rPebNo6cxwQXVhRt_ksNlSstEws-pA9baMjt1OD1obkr3ZwlgMSrWzG27U0ch-qaV5QNdsN2qJ4HNa0ppIzNpnJeBf75ILHFccAif_6WdFCcMVeMQUcqzlBjhHrQ2VoL3w2vbg" 
                  alt="Deep tissue massage" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Deep Tissue</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">90 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦25,000</p>
                <ul className="space-y-2 mb-6 text-on-surface-variant text-sm flex flex-col gap-1">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Targets chronic pain</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Post-gym recovery</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Intensive pressure</li>
                </ul>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>

            {/* Hot Stone */}
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvtZwwlXQYYc09zXBzhCZ-opBEzkO_yEdTyOwPn4TxfVySb3gRB0OO-szhklDNuHwHufv203LECCiOxoYcMANFYOCuVqQFPArUYNO2sJ4Mg6XuVQGhIng0v4-estEByhC2-tzpVed7ha0xgLprhFJTZHsqfJZG_eSFqacuduVjUjk6TSYzqqFgyxfM4yUeLrGS30UM-rvmw2BBR--Jw1hWv36loZGDdUZGGPoMVPurSOAngxgsDC2B4p9dmNHQbqhChUn9lMu-HyY" 
                  alt="Hot stone therapy" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Hot Stone</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">90 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦30,000</p>
                <ul className="space-y-2 mb-6 text-on-surface-variant text-sm flex flex-col gap-1">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Deep thermal relief</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Stress reduction</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-secondary shrink-0" /> Improves sleep quality</li>
                </ul>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
            
          </motion.div>
        )}

        {/* Tab 2 */}
        {activeTab === 'skin' && (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
          >
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <Leaf className="w-12 h-12 text-secondary opacity-30 mb-2"/>
                    <span className="text-secondary/60 text-xs font-label-caps uppercase">Radiant Skin</span>
                </div>
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Facials</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">60 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦35,000</p>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <Droplets className="w-12 h-12 text-secondary opacity-30 mb-2"/>
                    <span className="text-secondary/60 text-xs font-label-caps uppercase">Deep Cleanse</span>
                </div>
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Body Scrubs</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">45 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦25,000</p>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <Sparkles className="w-12 h-12 text-secondary opacity-30 mb-2"/>
                    <span className="text-secondary/60 text-xs font-label-caps uppercase">Luminous</span>
                </div>
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Glow Treatments</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">75 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦40,000</p>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Tab 3 */}
        {activeTab === 'packages' && (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
          >
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <HeartHandshake className="w-12 h-12 text-secondary opacity-30 mb-2"/>
                    <span className="text-secondary/60 text-xs font-label-caps uppercase">Togetherness</span>
                </div>
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Couples Retreat</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">120 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦150,000</p>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <Briefcase className="w-12 h-12 text-secondary opacity-30 mb-2"/>
                    <span className="text-secondary/60 text-xs font-label-caps uppercase">Executive</span>
                </div>
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Corporate Stress Relief</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">90 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦80,000</p>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="group bg-surface-container-lowest border border-outline-variant/20 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500">
              <div className="h-48 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <Sun className="w-12 h-12 text-secondary opacity-30 mb-2"/>
                    <span className="text-secondary/60 text-xs font-label-caps uppercase">Immersive</span>
                </div>
              </div>
              <div className="p-stack-md">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-sm text-headline-sm">Full-Day Experience</h3>
                  <span className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full text-[10px] font-bold">360 MINS</span>
                </div>
                <p className="text-secondary font-bold text-lg mb-4">₦350,000</p>
                <button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full border border-secondary text-secondary py-3 rounded-full font-label-caps text-label-caps hover:bg-secondary hover:text-on-secondary transition-colors">Book Session</button>
              </div>
            </motion.div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
