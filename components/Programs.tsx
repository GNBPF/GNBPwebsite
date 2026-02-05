import React from 'react';
import Section from './ui/Section';
import { PROGRAMS } from '../constants';
import { motion } from 'framer-motion';

const Programs: React.FC = () => {
  return (
    <Section id="programs" className="bg-stone-50 dark:bg-stone-900 transition-colors duration-500">
      <div className="text-center mb-20 md:mb-32">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-6xl text-earth-900 dark:text-stone-100 mb-6"
        >
          Customer Favorites <br/> <span className="italic text-earth-600 dark:text-earth-400">of the Week</span>
        </motion.h2>
        <p className="font-sans text-earth-600 dark:text-stone-400 uppercase tracking-widest text-xs font-bold">
          (Adapting our Solutions to Real World Problems)
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
        {PROGRAMS.map((program, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="group cursor-pointer flex flex-col h-full"
          >
            {/* Image/Icon Container */}
            <div className="bg-white dark:bg-earth-950 aspect-square mb-8 relative overflow-hidden flex items-center justify-center rounded-sm shadow-sm transition-all duration-500 group-hover:shadow-2xl dark:shadow-none border border-stone-100 dark:border-stone-800">
               {/* Abstract geometric background */}
               <div className="absolute inset-0 bg-stone-100 dark:bg-earth-900/20 opacity-50" />
               
               <motion.div 
                 whileHover={{ scale: 1.1, rotate: -5 }}
                 transition={{ duration: 0.4 }}
                 className="text-earth-900 dark:text-stone-200 relative z-10 w-full h-full flex items-center justify-center p-12"
               >
                 <program.icon strokeWidth={0.8} className="w-full h-full" />
               </motion.div>
               
               {/* Hover Overlay */}
               <div className="absolute inset-0 bg-earth-900/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
               
               {/* SDG Tags as "Price Tags" */}
               <div className="absolute bottom-6 right-6 flex flex-wrap justify-end gap-2 max-w-[80%]">
                 {program.sdgs.map((sdg, i) => (
                   <span key={i} className="text-[10px] font-bold px-3 py-1 bg-white dark:bg-stone-800 text-earth-900 dark:text-stone-200 uppercase tracking-wide shadow-sm border border-stone-100 dark:border-stone-700">
                     {sdg}
                   </span>
                 ))}
               </div>
            </div>

            <div className="flex flex-col flex-grow">
               <div className="flex justify-between items-baseline mb-3">
                 <h3 className="font-serif text-2xl font-medium text-earth-900 dark:text-stone-100 group-hover:text-earth-600 dark:group-hover:text-earth-400 transition-colors">{program.title}</h3>
                 <span className="text-xs text-stone-400 font-mono">0{idx + 1}</span>
               </div>
               <p className="font-sans text-sm text-stone-500 dark:text-stone-400 leading-relaxed max-w-sm">{program.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Programs;