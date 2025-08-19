
import React from 'react';
import { motion } from 'framer-motion';

export const ExpertSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            UMA SOLUÇÃO CRIADA PELA CIÊNCIA, VALIDADA POR UM ESPECIALISTA
          </h2>
          
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img  
                  alt="Dr. Sávio Andrade - Urologista especialista"
                  className="w-32 h-32 rounded-full object-cover"
                 src="https://horizons-cdn.hostinger.com/136b01f1-bf3c-4401-bbcc-711e9458c017/977bd1c0db75e8ded15fa56d78117d0d.jpg" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Dr. Sávio Andrade</h3>
                <p className="text-blue-600 font-semibold mb-4">Urologista - CRM 12345</p>
                <p className="text-gray-600 mb-6">
                  Formado pela USP com especialização em andrologia e medicina sexual. Mais de 15 anos de experiência no tratamento de disfunções sexuais masculinas.
                </p>
                <blockquote className="text-lg italic text-gray-700 border-l-4 border-blue-600 pl-4">
                  "Limcaps representa um avanço significativo no tratamento natural para aumento peniano. Os resultados clínicos são impressionantes e seguros."
                </blockquote>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
