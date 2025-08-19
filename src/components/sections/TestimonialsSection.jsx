import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Ricardo S.",
      age: 34,
      location: "São Paulo, SP",
      text: "Em 2 meses ganhei 4cm! Minha autoestima voltou e minha esposa está muito mais satisfeita. Recomendo!",
      rating: 5,
      image: "https://horizons-cdn.hostinger.com/136b01f1-bf3c-4401-bbcc-711e9458c017/ec45a1b35c027ff27ad65f347e4cb9b1.jpg"
    },
    {
      name: "Carlos M.",
      age: 28,
      location: "Rio de Janeiro, RJ", 
      text: "Estava cético no início, mas os resultados falam por si só. Aumentei 3cm em 45 dias. Produto incrível!",
      rating: 5,
      image: "https://horizons-cdn.hostinger.com/136b01f1-bf3c-4401-bbcc-711e9458c017/edfa74cab6a22226b387aba11202ddbd.jpg"
    },
    {
      name: "Fernando L.",
      age: 41,
      location: "Belo Horizonte, MG",
      text: "Depois dos 40 achei que não tinha mais jeito. Limcaps me provou o contrário. Ganhei confiança e tamanho!",
      rating: 5,
      image: "https://horizons-cdn.hostinger.com/136b01f1-bf3c-4401-bbcc-711e9458c017/cf8fc1f0df9af11c55a2357b53ae3a49.jpg"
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
            A TRANSFORMAÇÃO É REAL. VEJA O QUE ELES DIZEM:
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="border-t pt-4 flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={`Foto de ${testimonial.name}`} 
                  className="w-12 h-12 rounded-full object-cover" 
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.age} anos • {testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};