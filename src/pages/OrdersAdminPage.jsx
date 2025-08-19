import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';
import { StatCard } from '@/components/admin/StatCard';
import { OrdersToolbar } from '@/components/admin/OrdersToolbar';
import { OrdersTable } from '@/components/admin/OrdersTable';
import { 
  Package, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Download
} from 'lucide-react';

export function OrdersAdminPage() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadOrders();
    const handleStorageChange = () => loadOrders();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    setOrders(savedOrders);
  };

  const filteredOrders = useMemo(() => {
    let filtered = orders;
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(order => 
        order.fullName.toLowerCase().includes(lowercasedTerm) ||
        order.whatsapp.includes(searchTerm) ||
        order.city.toLowerCase().includes(lowercasedTerm) ||
        order.product?.name?.toLowerCase().includes(lowercasedTerm)
      );
    }
    return filtered;
  }, [orders, statusFilter, searchTerm]);

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
    toast({
      title: "Status atualizado",
      description: `Pedido marcado como ${newStatus}.`,
    });
  };

  const deleteOrder = (orderId) => {
    if (window.confirm("Tem certeza que deseja remover este pedido?")) {
      const updatedOrders = orders.filter(order => order.id !== orderId);
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      setOrders(updatedOrders);
      toast({
        title: "Pedido removido",
        description: "O pedido foi removido com sucesso.",
        variant: "destructive"
      });
    }
  };

  const exportOrders = () => {
    const csvContent = [
      ['ID', 'Nome', 'WhatsApp', 'Produto', 'Valor', 'Status', 'Data Pedido', 'Data Entrega', 'Endereço Completo'],
      ...filteredOrders.map(order => [
        order.id,
        order.fullName,
        `'${order.whatsapp}`,
        order.product?.name || 'N/A',
        order.product?.price?.toFixed(2).replace('.', ',') || '0,00',
        order.status,
        new Date(order.createdAt).toLocaleString('pt-BR'),
        new Date(order.deliveryDate).toLocaleDateString('pt-BR'),
        `"${order.street}, ${order.number}${order.complement ? `, ${order.complement}` : ''}, ${order.neighborhood}, ${order.city} - ${order.cep}"`
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pedidos_limcaps_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Exportação concluída",
      description: "Arquivo CSV com os pedidos filtrados foi baixado.",
    });
  };

  const stats = useMemo(() => ({
    total: orders.length,
    novos: orders.filter(o => o.status === 'novo').length,
    confirmados: orders.filter(o => o.status === 'confirmado').length,
    suspeitos: orders.filter(o => o.isSuspicious).length,
    totalValue: orders.reduce((sum, order) => sum + (order.product?.price || 0), 0)
  }), [orders]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="fixed top-4 left-4 z-50">
        <Button asChild variant="outline" size="sm">
          <Link to="/">← Voltar ao Site</Link>
        </Button>
      </div>
      <div className="max-w-7xl mx-auto pt-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-sm p-6 mb-6"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Painel de Pedidos</h1>
          <p className="text-gray-600">Gerencie seus pedidos e acompanhe as vendas.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <StatCard icon={Package} title="Total de Pedidos" value={stats.total} color="blue" />
          <StatCard icon={Users} title="Pedidos Novos" value={stats.novos} color="blue" />
          <StatCard icon={TrendingUp} title="Confirmados" value={stats.confirmados} color="green" />
          <StatCard icon={AlertTriangle} title="Suspeitos" value={stats.suspeitos} color="orange" />
          <StatCard icon={TrendingUp} title="Valor Total" value={`R$ ${stats.totalValue.toFixed(2).replace('.', ',')}`} color="purple" />
        </div>

        <OrdersToolbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onExport={exportOrders}
        />

        <OrdersTable
          orders={filteredOrders}
          onStatusChange={updateOrderStatus}
          onDelete={deleteOrder}
        />
      </div>
    </div>
  );
}