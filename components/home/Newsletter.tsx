import SectionCard from '@/components/ui/SectionCard';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      if (!res.ok) {
        setStatus('error');
        return;
      }
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <SectionCard title="Stay ahead of what's next" description="Get early access to new drops, exclusive offers, and premium discoveries.">
      <form onSubmit={subscribe} className="flex w-full max-w-md items-center gap-3">
        <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-border bg-surface px-3 py-2 text-sm text-text outline-none" />
        <button type="submit" disabled={status === 'loading'} className="border border-primary bg-primary px-4 py-2 text-xs font-bold text-background">{status === 'loading' ? 'Signing up...' : 'Subscribe'}</button>
      </form>
      {status === 'success' && <p className="mt-2 text-sm text-success">Thanks — you're subscribed.</p>}
      {status === 'error' && <p className="mt-2 text-sm text-primary">Failed to subscribe. Please try again.</p>}
    </SectionCard>
  );
}
