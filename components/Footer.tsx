import React from 'react';
import { CONTACT_INFO, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-earth-900 dark:bg-black text-stone-300 py-24 transition-colors duration-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 border-b border-earth-800 dark:border-stone-900 pb-24">
           
           <div className="lg:col-span-2">
              <h2 className="font-serif text-4xl text-stone-100 mb-8">GNBPF</h2>
              <p className="font-sans text-sm md:text-base max-w-md text-stone-400 mb-8 leading-relaxed">
                 Premium environmental action designed for clarity, comfort, and everyday confidence. We follow 17 SDGs to ensure a sustainable future for everyone.
              </p>
           </div>

           <div>
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-stone-500 mb-6">Explore</h4>
              <ul className="space-y-4 font-sans text-sm">
                 {NAV_LINKS.map(link => (
                    <li key={link.label}><a href={link.href} className="hover:text-white transition-colors">{link.label}</a></li>
                 ))}
              </ul>
           </div>

           <div>
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-stone-500 mb-6">Contact</h4>
              <ul className="space-y-4 font-sans text-sm text-stone-400">
                 <li>{CONTACT_INFO.address}</li>
                 <li>{CONTACT_INFO.email}</li>
                 <li>{CONTACT_INFO.phone}</li>
                 <li className="pt-8 text-stone-600">© 2025 Global Network</li>
              </ul>
           </div>

        </div>
        
        {/* Large Typography Footer */}
        <div className="pt-16 flex justify-between items-end opacity-20 hover:opacity-50 transition-opacity duration-500 select-none">
           <h1 className="font-serif text-[12vw] leading-none text-stone-100 uppercase">
              Action
           </h1>
           <h1 className="font-serif text-[12vw] leading-none text-stone-100 uppercase">
              Now
           </h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer;