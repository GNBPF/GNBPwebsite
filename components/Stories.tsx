import React from 'react';
import { STORIES } from '../constants';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { StoryItem } from '../types';

const Stories: React.FC = () => {
  return (
    <section id="stories" className="py-24 md:py-40 bg-stone-100 dark:bg-earth-950 transition-colors duration-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <span className="font-sans text-earth-600 dark:text-earth-400 uppercase tracking-widest text-xs font-bold mb-6 block pl-1">
              Voices of Change
            </span>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-earth-900 dark:text-white leading-[0.95] tracking-tight">
              Real Stories. <br/>
              <span className="text-stone-400 dark:text-stone-600 italic">Real Impact.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block pb-2"
          >
            <a href="#" className="group flex items-center gap-4 text-earth-900 dark:text-white font-sans text-sm font-bold uppercase tracking-widest hover:text-earth-600 dark:hover:text-stone-300 transition-colors">
              View All Stories
              <span className="w-12 h-12 rounded-full border border-earth-200 dark:border-stone-800 flex items-center justify-center group-hover:bg-earth-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-earth-900 transition-all duration-300">
                <ArrowRight size={18} />
              </span>
            </a>
          </motion.div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Feature (Span 2) */}
          <StoryCard 
            story={STORIES[0]} 
            className="md:col-span-2 min-h-[500px]" 
            badge="Featured Story"
          />

          {/* Card 2: Portrait (Span 1) */}
          <StoryCard 
            story={STORIES[1]} 
            className="md:col-span-1 min-h-[500px]" 
            badge="Latest Update"
          />

          {/* Card 3: Wide (Span 3) */}
          <StoryCard 
            story={STORIES[2]} 
            className="md:col-span-3 min-h-[400px] md:min-h-[500px]" 
            badge="Community Spotlight"
            wide
          />

        </div>

        {/* Mobile View All Button */}
        <div className="mt-12 md:hidden flex justify-center">
          <a href="#" className="px-8 py-4 border border-earth-900 dark:border-stone-200 text-earth-900 dark:text-stone-200 text-xs font-bold uppercase tracking-widest hover:bg-earth-900 hover:text-white dark:hover:bg-white dark:hover:text-earth-900 transition-colors rounded-full">
            View All Stories
          </a>
        </div>

      </div>
    </section>
  );
};

interface StoryCardProps {
  story: StoryItem;
  className?: string;
  badge?: string;
  wide?: boolean;
}

const StoryCard: React.FC<StoryCardProps> = ({ story, className = "", badge, wide = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`group relative overflow-hidden rounded-[2rem] bg-white dark:bg-stone-900 ${className}`}
    >
      {/* Background Image with Hover Scale */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/${story.imageSeed}/1200/800`} 
          alt={story.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-950/90 via-earth-950/20 to-transparent transition-opacity duration-500 opacity-60 group-hover:opacity-80" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
        
        {/* Top Badge */}
        <div className="flex justify-between items-start">
          {badge && (
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full border border-white/20">
              {badge}
            </span>
          )}
          
          {/* Arrow Icon */}
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={20} />
          </div>
        </div>

        {/* Bottom Text */}
        <div className={`transform transition-transform duration-500 group-hover:-translate-y-2 ${wide ? 'max-w-4xl' : ''}`}>
          <h3 className={`font-serif text-white mb-4 leading-tight ${wide ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'}`}>
            {story.title}
          </h3>
          <div className="overflow-hidden max-h-0 group-hover:max-h-32 transition-all duration-500 ease-in-out">
            <p className="text-stone-300 font-sans text-sm md:text-base leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 mb-2">
              {story.snippet}
            </p>
          </div>
          <p className="text-stone-400 text-xs font-bold uppercase tracking-widest mt-2">
            By {story.author}
          </p>
        </div>

      </div>
    </motion.div>
  );
};

export default Stories;