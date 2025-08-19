import React from 'react';
import { motion } from 'framer-motion';

export function StatCard({ icon: Icon, title, value, color, delay = 0 }) {
  const colorClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    orange: 'text-orange-600',
    purple: 'text-purple-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white p-4 sm:p-6 rounded-lg shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className={`text-2xl font-bold ${colorClasses[color] || 'text-gray-900'}`}>{value}</p>
        </div>
        {Icon && <Icon className={`h-8 w-8 ${colorClasses[color] || 'text-gray-400'}`} />}
      </div>
    </motion.div>
  );
}