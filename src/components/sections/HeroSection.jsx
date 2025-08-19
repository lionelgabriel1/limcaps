
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export const HeroSection = ({ content }) => {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {content.title}
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            {content.subtitle}
          </p>
          <p className="text-base md:text-lg mb-10 opacity-80 max-w-2xl mx-auto">
            {content.description}
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button 
              onClick={() => document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 h-auto font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              {content.cta_text}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 flex justify-center"
        >
          <div className="relative">
            <img  
              alt="Frasco do Limcaps - Suplemento para aumento natural"
              className="w-64 md:w-80 h-auto floating"
             src="https://horizons-cdn.hostinger.com/136b01f1-bf3c-4401-bbcc-711e9458c017/cf18a78f31af8cb2ce4408f82d67f498.jpg" />
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold pulse-animation">
              NOVO!
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
