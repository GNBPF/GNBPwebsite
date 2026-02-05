import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_CONTENT } from '../constants';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]); // Text Parallax
  const y2 = useTransform(scrollY, [0, 500], [0, -100]); // Image Parallax
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden bg-stone-50 dark:bg-earth-950 transition-colors duration-500">
      
      {/* Background Noise Texture */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] dark:opacity-[0.05] pointer-events-none" />

      {/* Editorial Layout Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 h-full relative z-10 flex flex-col items-center justify-center">
        
        {/* Top Text */}
        <motion.div 
          style={{ y: y1, opacity }}
          className="text-center relative z-20 -mb-6 sm:-mb-12 md:-mb-20 mix-blend-difference pointer-events-none"
        >
           <h1 className="font-serif text-[15vw] xl:text-[12rem] leading-none text-earth-900 dark:text-stone-200 opacity-90 transition-colors duration-500">
            Better
           </h1>
        </motion.div>

        {/* Central Image - Parallax */}
        <motion.div 
          style={{ y: y2 }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[85vw] md:max-w-2xl aspect-[3/4] md:aspect-[16/9] overflow-hidden rounded-t-[40vw] rounded-b-[40vw] md:rounded-t-[10rem] md:rounded-b-[10rem] shadow-2xl mx-auto my-4 border border-white/20 dark:border-white/5"
        >
           <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2513&auto=format&fit=crop" 
            alt="Nature and Sustainability" 
            className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110"
           />
        </motion.div>

        {/* Bottom Text */}
        <motion.div 
          style={{ y: y1, opacity }}
          className="text-center relative z-20 -mt-6 sm:-mt-12 md:-mt-20 pointer-events-none"
        >
           <h1 className="font-serif text-[15vw] xl:text-[12rem] leading-none text-earth-900/90 dark:text-stone-200/90 italic transition-colors duration-500">
            Planet
           </h1>
        </motion.div>

        {/* Description & CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 sm:mt-20 max-w-xl text-center relative z-30 px-4"
        >
          <p className="text-lg md:text-xl text-earth-800 dark:text-stone-300 font-sans mb-10 leading-relaxed font-light">
            {HERO_CONTENT.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full">
            <a href="#involved" className="w-full sm:w-auto px-10 py-4 bg-earth-900 dark:bg-stone-100 text-stone-100 dark:text-earth-900 text-sm tracking-widest uppercase hover:bg-earth-800 dark:hover:bg-white transition-colors duration-300 font-bold rounded-full">
              Start Your Journey
            </a>
            <a href="#programs" className="w-full sm:w-auto px-10 py-4 border border-earth-900 dark:border-stone-400 text-earth-900 dark:text-stone-200 text-sm tracking-widest uppercase hover:bg-earth-900 hover:text-white dark:hover:bg-stone-800 dark:hover:border-stone-800 transition-colors duration-300 font-bold rounded-full">
              Our Programs
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;