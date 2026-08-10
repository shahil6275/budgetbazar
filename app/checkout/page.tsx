'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';

interface Address {
  id: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

interface CartItem {
  id: string;
  quantity: number;
  variant: {
    id: string;
    name: string;
    options: Record<string, string>;
    stock: number;
    price: number;
    image: string;
    product: {
      id: string;
      name: string;
      slug: string;
      images: string[];
      category: string;
      categoryId: string;
    };
  };
}

const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export default function CheckoutPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'IN',
    isDefault: false,
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [cartRes, addressesRes] = await Promise.all([
          fetch('/api/cart'),
          fetch('/api/addresses'),
        ]);

        const cartData = await cartRes.json();
        const addressesData = await addressesRes.json();

        if (cartData.items) setCartItems(cartData.items);
        if (addressesData.addresses) {
          setAddresses(addressesData.addresses);
          const defaultAddr = addressesData.addresses.find((a: Address) => a.isDefault);
          if (defaultAddr) setSelectedAddressId(defaultAddr.id);
        }
      } catch (error) {
        console.error('Failed to fetch checkout data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAddress),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Failed to add address');
        return;
      }

      const data = await res.json();
      setAddresses([...addresses, data.address]);
      setSelectedAddressId(data.address.id);
      setShowAddressForm(false);
      setNewAddress({ fullName: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: 'IN', isDefault: false });
      setError('');
    } catch (error) {
      setError('Failed to add address');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setError('Please select a delivery address');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const validateRes = await fetch('/api/checkout/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          addressId: selectedAddressId,
          items: cartItems.map((item) => ({ variantId: item.variant.id, quantity: item.quantity })),
        }),
      });

      const validateData = await validateRes.json();
      if (!validateRes.ok || !validateData.valid) {
        setError(validateData.error || 'Checkout validation failed');
        setSubmitting(false);
        return;
      }

      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          addressId: selectedAddressId,
          paymentMethod: 'COD',
          items: cartItems.map((item) => ({ variantId: item.variant.id, quantity: item.quantity })),
        }),
      });

      if (!orderRes.ok) {
        const data = await orderRes.json();
        setError(data.error || 'Failed to place order');
        setSubmitting(false);
        return;
      }

      window.location.href = '/orders';
    } catch (error) {
      setError('Failed to place order');
      setSubmitting(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);

  if (loading) {
    return (
      <PageShell title="Checkout" description="Complete your order.">
        <SectionCard title="Checkout">
          <p className="text-sm text-textMuted">Loading checkout...</p>
        </SectionCard>
      </PageShell>
    );
  }

  if (cartItems.length === 0) {
    return (
      <PageShell title="Checkout" description="Complete your order.">
        <SectionCard title="Checkout">
          <div className="py-12 text-center">
            <p className="font-display text-3xl text-text">Your cart is empty.</p>
            <p className="mt-3 text-sm text-textMuted">Add items to your cart before checking out.</p>
            <Link href="/products" className="mt-6 inline-flex border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Continue shopping</Link>
          </div>
        </SectionCard>
      </PageShell>
    );
  }

  return (
    <PageShell title="Checkout" description="Complete your order.">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.5fr]">
        <div className="space-y-6">
          <SectionCard title="Delivery address">
            {addresses.length === 0 && !showAddressForm ? (
              <div className="py-6 text-center">
                <p className="text-sm text-textMuted">No addresses saved yet.</p>
                <button type="button" onClick={() => setShowAddressForm(true)} className="mt-3 border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Add an address</button>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses.map((address) => (
                  <label key={address.id} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition ${selectedAddressId === address.id ? 'border-primary bg-primary/5' : 'border-border hover:border-textMuted'}`}>
                    <input type="radio" name="address" value={address.id} checked={selectedAddressId === address.id} onChange={() => setSelectedAddressId(address.id)} className="mt-1" />
                    <div>
                      <p className="text-sm font-medium text-text">{address.fullName}</p>
                      <p className="text-xs text-textMuted">{address.line1}{address.line2 ? `, ${address.line2}` : ''}</p>
                      <p className="text-xs text-textMuted">{address.city}, {address.state} {address.postalCode}</p>
                      <p className="text-xs text-textMuted">{address.country}</p>
                      {address.isDefault && <span className="mt-1 inline-block text-[0.6rem] font-bold uppercase tracking-[0.12em] text-primary">Default</span>}
                    </div>
                  </label>
                ))}
                <button type="button" onClick={() => setShowAddressForm(!showAddressForm)} className="text-xs font-semibold text-primary transition hover:text-accent">
                  {showAddressForm ? 'Cancel' : '+ Add new address'}
                </button>
              </div>
            )}

            {showAddressForm && (
              <form onSubmit={handleAddAddress} className="mt-4 space-y-3 border-t border-border pt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input type="text" placeholder="Full name" required value={newAddress.fullName} onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                  <input type="tel" placeholder="Phone number" required value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                </div>
                <input type="text" placeholder="Address line 1" required value={newAddress.line1} onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                <input type="text" placeholder="Address line 2 (optional)" value={newAddress.line2} onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                <div className="grid gap-3 sm:grid-cols-3">
                  <input type="text" placeholder="City" required value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                  <input type="text" placeholder="State" required value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                  <input type="text" placeholder="Postal code" required value={newAddress.postalCode} onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" />
                </div>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={newAddress.isDefault} onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })} className="h-4 w-4" />
                  <span className="text-xs text-textMuted">Set as default address</span>
                </label>
                <button type="submit" className="border border-primary bg-primary px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent">Save address</button>
              </form>
            )}
          </SectionCard>

          <SectionCard title="Order items">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="h-16 w-14 shrink-0 overflow-hidden bg-surface">
                    <img src={item.variant.image} alt={item.variant.product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 justify-between">
                    <div>
                      <p className="text-sm font-medium text-text">{item.variant.product.name}</p>
                      <p className="text-xs text-textMuted">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-text">{formatPrice(item.variant.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Payment method">
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-primary bg-primary/5 p-4">
              <input type="radio" name="payment" value="COD" checked readOnly className="mt-1" />
              <div>
                <p className="text-sm font-medium text-text">Cash on Delivery</p>
                <p className="mt-1 text-xs text-textMuted">Pay in cash when your order is delivered. No online payment required.</p>
              </div>
            </label>
          </SectionCard>
        </div>

        <div>
          <SectionCard title="Order summary">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-textMuted">Subtotal</span>
                <span className="text-text">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-textMuted">Shipping</span>
                <span className="text-text">Calculated at checkout</span>
              </div>
              <div className="border-t border-border pt-3">
                <div className="flex justify-between">
                  <span className="text-sm font-semibold text-text">Total</span>
                  <span className="text-sm font-semibold text-primary">{formatPrice(subtotal)}</span>
                </div>
              </div>
              {error && <p className="text-xs text-primary">{error}</p>}
              <button type="button" onClick={handlePlaceOrder} disabled={submitting || !selectedAddressId} className="mt-4 flex w-full items-center justify-center border border-primary bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45">
                {submitting ? 'Placing order...' : 'Place COD order'}
              </button>
              <p className="text-center text-[0.65rem] text-textMuted">You will pay cash on delivery.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </PageShell>
  );
}