import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Eye, Trash2, AlertTriangle } from 'lucide-react';

const statusOptions = [
  { value: 'novo', label: 'Novo', color: 'blue' },
  { value: 'confirmado', label: 'Confirmado', color: 'green' },
  { value: 'enviado', label: 'Enviado', color: 'purple' },
  { value: 'cancelado', label: 'Cancelado', color: 'red' },
  { value: 'suspeito', label: 'Suspeito', color: 'orange' }
];

const getStatusClasses = (status) => {
  const config = statusOptions.find(s => s.value === status);
  if (!config) return 'bg-gray-100 text-gray-800 focus:ring-gray-500';
  return {
    blue: 'bg-blue-100 text-blue-800 focus:ring-blue-500',
    green: 'bg-green-100 text-green-800 focus:ring-green-500',
    purple: 'bg-purple-100 text-purple-800 focus:ring-purple-500',
    red: 'bg-red-100 text-red-800 focus:ring-red-500',
    orange: 'bg-orange-100 text-orange-800 focus:ring-orange-500',
  }[config.color];
};

export function OrdersTable({ orders, onStatusChange, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-lg shadow-sm overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Datas</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                  Nenhum pedido encontrado.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{order.fullName}</div>
                    <div className="text-gray-500">{order.whatsapp}</div>
                    <div className="text-gray-500">{order.city}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-gray-900">{order.product?.name || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">
                      R$ {order.product?.price?.toFixed(2).replace('.', ',') || '0,00'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Select value={order.status} onValueChange={(value) => onStatusChange(order.id, value)}>
                      <SelectTrigger className={`w-32 border-0 text-xs rounded-full px-3 py-1 focus:ring-2 focus:ring-offset-2 ${getStatusClasses(order.status)}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {order.isSuspicious && (
                      <div className="mt-1 flex items-center text-xs text-orange-600">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Suspeito
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    <div>Pedido: {new Date(order.createdAt).toLocaleDateString('pt-BR')}</div>
                    <div>Entrega: {new Date(order.deliveryDate).toLocaleDateString('pt-BR')}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toast({
                          title: "Endereço de Entrega",
                          description: `${order.street}, ${order.number}${order.complement ? `, ${order.complement}` : ''} - ${order.neighborhood}, ${order.city}, ${order.cep}`,
                        })}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onDelete(order.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}