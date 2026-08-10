'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';
import ProfileView from '@/components/account/ProfileView';

export default function AccountPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<{ id: string; email: string; name: string | null; role: string } | null>(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
        }
      } catch (error) {
        console.error('Failed to fetch session:', error);
      }
    };

    fetchSession();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (mode === 'signup') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, name }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Failed to create account');
          setLoading(false);
          return;
        }

        setSuccess('Account created successfully! You can now sign in.');
        setMode('signin');
        setPassword('');
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Failed to log in');
          setLoading(false);
          return;
        }

        setUser(data.user);
        setSuccess('Signed in successfully!');
        setEmail('');
        setPassword('');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setSuccess('Signed out successfully');
    } catch (error) {
      setError('Failed to log out');
    }
  };

  if (user) {
    return (
      <PageShell title="Account" description="Your account details.">
        <SectionCard title="Welcome back">
          <ProfileView user={user} onLogout={handleLogout} />
        </SectionCard>
      </PageShell>
    );
  }

  return (
    <PageShell title="Account" description="Sign in to your account or create a new one.">
      <div className="max-w-md">
        <SectionCard title={mode === 'signin' ? 'Sign in' : 'Create account'}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.13em] text-textMuted">Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" placeholder="Your name" />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.13em] text-textMuted">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" placeholder="you@example.com" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.13em] text-textMuted">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="w-full border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition focus:border-primary" placeholder="Min. 6 characters" />
            </div>
            {error && <p className="text-xs text-primary">{error}</p>}
            {success && <p className="text-xs text-success">{success}</p>}
            <button type="submit" disabled={loading} className="w-full border border-primary bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45">
              {loading ? 'Please wait...' : mode === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-textMuted">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setSuccess(''); }} className="font-semibold text-primary transition hover:text-accent">
              {mode === 'signin' ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </SectionCard>
      </div>
    </PageShell>
  );
}