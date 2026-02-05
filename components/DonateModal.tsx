import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, CreditCard, ArrowRight } from 'lucide-react';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DonateModal: React.FC<DonateModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-earth-950/60 backdrop-blur-md"
          />
          
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          >
            <div className="bg-white dark:bg-stone-900 w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden relative">
              
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-earth-900 dark:text-stone-100 hover:rotate-90 transition-transform"
              >
                <X size={20} />
              </button>

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-earth-100 dark:bg-earth-900 rounded-full flex items-center justify-center text-earth-600 dark:text-earth-300">
                    <Heart size={20} fill="currentColor" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-earth-900 dark:text-white">Support the Cause</h2>
                </div>

                <p className="text-stone-600 dark:text-stone-300 mb-8 font-sans leading-relaxed">
                  Your contribution directly funds reforestation, clean water initiatives, and educational programs globally.
                </p>

                {/* Amount Selection */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {['$10', '$25', '$50'].map((amount) => (
                    <button key={amount} className="py-3 px-4 rounded-xl border border-stone-200 dark:border-stone-700 font-bold text-earth-900 dark:text-white hover:bg-earth-50 dark:hover:bg-earth-900/30 hover:border-earth-500 transition-all focus:ring-2 focus:ring-earth-500">
                      {amount}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="relative mb-8">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">$</span>
                  <input 
                    type="number" 
                    placeholder="Enter custom amount" 
                    className="w-full pl-8 pr-4 py-4 bg-stone-50 dark:bg-stone-800 rounded-xl border-none focus:ring-2 focus:ring-earth-500 text-earth-900 dark:text-white font-sans"
                  />
                </div>

                <button className="w-full py-4 bg-earth-900 dark:bg-earth-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-earth-800 dark:hover:bg-earth-500 transition-colors shadow-lg shadow-earth-900/20">
                  <CreditCard size={18} />
                  Proceed to Pay
                  <ArrowRight size={18} />
                </button>
                
                <p className="text-center text-xs text-stone-400 mt-6">
                  Secure payment processed by Stripe. Tax deductible.
                </p>
              </div>
              
              {/* Decorative bottom strip */}
              <div className="h-2 w-full bg-gradient-to-r from-earth-400 via-earth-600 to-earth-800" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DonateModal;