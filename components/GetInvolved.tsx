import React from 'react';
import Section from './ui/Section';
import { motion } from 'framer-motion';

const GetInvolved: React.FC = () => {
  return (
    <Section id="involved" className="bg-white dark:bg-stone-900 transition-colors duration-500" noPadding>
       <div className="py-24 md:py-40 text-center max-w-5xl mx-auto px-4">
          
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="mb-10"
          >
             {/* Small avatars group */}
             <div className="flex justify-center -space-x-5 mb-8">
                {[1,2,3].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i + 50}/100/100`} className="w-14 h-14 rounded-full border-4 border-white dark:border-stone-900 grayscale hover:grayscale-0 transition-all z-0 hover:z-10 hover:scale-110" alt="Member" />
                ))}
                <div className="w-14 h-14 rounded-full border-4 border-white dark:border-stone-900 bg-earth-900 dark:bg-stone-100 text-white dark:text-earth-900 flex items-center justify-center text-xs font-bold z-10">+2k</div>
             </div>
          </motion.div>

          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-earth-900 dark:text-white mb-10 leading-tight">
             Join Thousands Who Trust <br/> <span className="italic text-earth-600 dark:text-stone-400">GNBPF</span> for a Better Future
          </h2>
          
          <p className="font-sans text-lg md:text-xl text-stone-600 dark:text-stone-400 mb-16 max-w-2xl mx-auto leading-relaxed">
            Seeing better starts with the right action. Every event we host is more than just a gathering, it’s a spark for change.
          </p>

          <a href="#stories" className="inline-block border-b border-earth-900 dark:border-white pb-1 text-earth-900 dark:text-white font-serif italic text-xl md:text-2xl hover:text-earth-600 dark:hover:text-stone-300 hover:border-earth-600 transition-colors mb-24">
            → Read Their Stories
          </a>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-stone-200 dark:border-stone-800">
             <ActionBox title="Donate" subtitle="Fund the change" delay={0} />
             <ActionBox title="Volunteer" subtitle="Be the hands" delay={0.1} />
             <ActionBox title="Partner" subtitle="Scale the impact" delay={0.2} />
          </div>
       </div>
    </Section>
  );
};

const ActionBox = ({ title, subtitle, delay }: { title: string, subtitle: string, delay: number }) => (
   <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group border-b md:border-b-0 md:border-r border-stone-200 dark:border-stone-800 p-12 lg:p-16 hover:bg-stone-50 dark:hover:bg-earth-950 transition-colors cursor-pointer last:border-r-0"
   >
      <h3 className="font-serif text-3xl md:text-4xl text-earth-900 dark:text-stone-100 mb-3 group-hover:translate-x-2 transition-transform">{title}</h3>
      <p className="font-sans text-xs uppercase tracking-widest text-stone-400 group-hover:text-earth-600 dark:group-hover:text-earth-400 font-bold">{subtitle}</p>
   </motion.div>
);

export default GetInvolved;