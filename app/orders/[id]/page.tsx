import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';

async function fetchOrder(id: string) {
  const res = await fetch(`/api/orders/${id}`);
  if (!res.ok) throw new Error('Failed to fetch order');
  return res.json();
}

function Timeline({ status, createdAt, updatedAt }: { status: string; createdAt: string; updatedAt: string }) {
  const steps = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
  return (
    <div className="space-y-4">
      {steps.map((s) => {
        const done = steps.indexOf(s) <= Math.max(0, steps.indexOf(status));
        return (
          <div key={s} className="flex items-start gap-4">
            <div className={`h-3 w-3 rounded-full ${done ? 'bg-primary' : 'bg-border'}`} />
            <div>
              <p className={`text-sm font-semibold ${done ? 'text-text' : 'text-textMuted'}`}>{s}</p>
              <p className="text-xs text-textMuted">{s === 'PENDING' ? `Placed: ${new Date(createdAt).toLocaleString()}` : `Updated: ${new Date(updatedAt).toLocaleString()}`}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  try {
    const data = await fetchOrder(params.id);
    const order = data.order;
    return (
      <PageShell title={`Order ${order.id}`} description="Track your order.">
        <SectionCard title={`Order #${order.id.slice(0, 8)}`}>
          <div className="space-y-4">
            <p className="text-sm text-textMuted">Total: ₹{order.totalAmount}</p>
            <p className="text-sm text-textMuted">
              Payment: {order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod}
              {order.paymentStatus ? ` (${order.paymentStatus})` : ''}
            </p>
            <Timeline status={order.status} createdAt={order.createdAt} updatedAt={order.updatedAt} />
          </div>
        </SectionCard>
      </PageShell>
    );
  } catch (err) {
    return (
      <PageShell title="Order not found" description="Order not found.">
        <SectionCard title="Order not found">
          <p className="text-sm text-textMuted">Unable to load order details.</p>
        </SectionCard>
      </PageShell>
    );
  }
}
