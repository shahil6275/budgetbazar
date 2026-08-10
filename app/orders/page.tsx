'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';

interface OrderItem {
  id: string;
  productName: string;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Order {
  id: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  totalAmount: number;
  currency: string;
  customerNote?: string;
  createdAt: string;
  updatedAt: string;
  address: {
    fullName: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  shippingRule?: { name: string } | null;
  items: OrderItem[];
}

const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/orders');
        const data = await res.json();
        if (data.orders) {
          setOrders(data.orders);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const statusColors: Record<string, string> = {
    PENDING: 'bg-primary/10 text-primary',
    CONFIRMED: 'bg-success/10 text-success',
    PROCESSING: 'bg-primary/10 text-primary',
    SHIPPED: 'bg-success/10 text-success',
    DELIVERED: 'bg-success/10 text-success',
    CANCELLED: 'bg-primary/10 text-primary',
  };

  return (
    <PageShell title="Orders" description="Track and review your order history.">
      {loading ? (
        <SectionCard title="Order history">
          <p className="text-sm text-textMuted">Loading your orders...</p>
        </SectionCard>
      ) : orders.length === 0 ? (
        <SectionCard title="Order history">
          <div className="py-12 text-center">
            <p className="font-display text-3xl text-text">No orders yet.</p>
            <p className="mt-3 text-sm text-textMuted">Once you place an order, it will appear here.</p>
            <Link href="/products" className="mt-6 inline-flex border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Start shopping</Link>
          </div>
        </SectionCard>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <SectionCard key={order.id} title={`Order #${order.id.slice(0, 8)}`}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-textMuted">Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <span className={`inline-block rounded-full px-2 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] ${statusColors[order.status] || 'bg-surface text-textMuted'}`}>{order.status}</span>
                      <span className="inline-block rounded-full bg-surface px-2 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-textMuted">
                        {order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod} · {order.paymentStatus}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-primary">{formatPrice(order.totalAmount)}</p>
                </div>
                <button type="button" onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)} className="text-xs font-semibold text-primary transition hover:text-accent">
                  {expandedOrder === order.id ? 'Hide details' : 'View details'}
                </button>
                {expandedOrder === order.id && (
                  <div className="border-t border-border pt-4">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <div>
                            <p className="font-medium text-text">{item.productName}</p>
                            <p className="text-xs text-textMuted">{item.variantLabel} × {item.quantity}</p>
                          </div>
                          <p className="text-text">{formatPrice(item.totalPrice)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 space-y-1 border-t border-border pt-3 text-xs text-textMuted">
                      <p>Payment: {order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod} ({order.paymentStatus})</p>
                      <p>Ship to: {order.address.fullName}, {order.address.line1}, {order.address.city}, {order.address.state} {order.address.postalCode}</p>
                      {order.shippingRule && <p>Shipping: {order.shippingRule.name}</p>}
                    </div>
                  </div>
                )}
              </div>
            </SectionCard>
          ))}
        </div>
      )}
    </PageShell>
  );
}