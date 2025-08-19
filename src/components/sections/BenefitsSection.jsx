import React from 'react';
import { motion } from 'framer-motion';

export const BenefitsSection = () => {
  const benefits = [
    {
      icon: "😔",
      title: "FALTA DE CONFIANÇA",
      description: "Você se sente inseguro e envergonhado com o tamanho do seu pênis, afetando sua autoestima e relacionamentos."
    },
    {
      icon: "😰", 
      title: "PERFORMANCE RUIM",
      description: "Sua performance na cama não está à altura das suas expectativas, causando frustração e ansiedade."
    },
    {
      icon: "💔",
      title: "RELACIONAMENTOS AFETADOS", 
      description: "A insegurança está prejudicando seus relacionamentos íntimos e sua vida sexual."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            AS 3 FRUSTRAÇÕES QUE TE IMPEDEM NA HORA H:
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-lg text-center card-hover"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};