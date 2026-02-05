import React from 'react';
import { MISSION_STATEMENT, STATS } from '../constants';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div id="about" className="bg-earth-900 dark:bg-black text-stone-100 transition-colors duration-500 relative overflow-hidden">
      
      {/* Responsive Split Layout */}
      <div className="grid lg:grid-cols-2 min-h-screen">
        
        {/* Left: Content Panel */}
        <div className="p-8 sm:p-12 lg:p-24 xl:p-32 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-earth-700 dark:border-earth-900">
           <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-sans text-stone-400 uppercase tracking-[0.2em] text-xs font-bold mb-8"
           >
              Our Philosophy
           </motion.span>
           
           <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl leading-[1.1] mb-10"
           >
             Explore Our Signature <span className="italic text-stone-400">Impact</span>
           </motion.h2>
           
           <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-lg md:text-xl text-stone-300 leading-relaxed mb-16 max-w-xl font-light"
           >
             {MISSION_STATEMENT}
           </motion.p>

           <div className="grid grid-cols-2 gap-x-8 gap-y-16">
              {STATS.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                >
                  <div className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-3 text-white">{stat.value}</div>
                  <div className="font-sans text-xs uppercase tracking-widest text-stone-500 font-bold">{stat.label}</div>
                  <div className="mt-2 text-sm text-stone-400 hidden sm:block">{stat.description}</div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Right: Immersive Image Panel */}
        <div className="relative h-[60vh] lg:h-auto overflow-hidden group">
           <motion.div 
             initial={{ scale: 1.1 }}
             whileInView={{ scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5 }}
             className="w-full h-full"
           >
             <img 
               src="https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2070&auto=format&fit=crop" 
               alt="Hands planting" 
               className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 opacity-80"
             />
           </motion.div>
           
           {/* Dark Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-earth-900 via-transparent to-transparent opacity-90 lg:opacity-60" />
           
           {/* Interactive Badge */}
           <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
              <div className="text-white max-w-xs">
                 <p className="font-serif text-3xl italic">For The Planet</p>
                 <p className="text-sm text-stone-300 mt-2">Joining hands across 18 countries.</p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 45 }}
                className="w-16 h-16 bg-white dark:bg-stone-800 rounded-full flex items-center justify-center text-earth-900 dark:text-white shadow-xl"
              >
                 <ArrowUpRight size={28} />
              </motion.button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default About;