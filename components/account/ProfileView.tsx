'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Props { user: { id: string; email: string; name: string | null; role: string }; onLogout: () => void }

export default function ProfileView({ user, onLogout }: Props) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const [changing, setChanging] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const saveProfile = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/auth/profile', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || 'Failed to save');
      } else {
        setMessage('Profile updated');
        setEditing(false);
      }
    } catch (err) { setMessage('Failed to save'); }
    setSaving(false);
    setTimeout(() => setMessage(''), 2500);
  };

  const changePassword = async () => {
    try {
      const res = await fetch('/api/auth/change-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ currentPassword, newPassword }) });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || 'Failed to change password');
      } else {
        setMessage('Password changed');
        setChanging(false);
        setCurrentPassword('');
        setNewPassword('');
      }
    } catch (err) { setMessage('Failed to change password'); }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-textMuted">Email</p>
        <p className="text-base font-medium text-text">{user.email}</p>
      </div>
      <div>
        <p className="text-sm text-textMuted">Name</p>
        {!editing ? (
          <div className="flex items-center gap-3">
            <p className="text-base font-medium text-text">{name || '—'}</p>
            <button type="button" onClick={() => setEditing(true)} className="text-xs font-semibold text-primary">Edit</button>
          </div>
        ) : (
          <div className="flex gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} className="border border-border bg-surface px-3 py-2 text-sm text-text outline-none" />
            <button type="button" onClick={saveProfile} disabled={saving} className="text-xs font-semibold text-primary">Save</button>
            <button type="button" onClick={() => { setEditing(false); setName(user.name || ''); }} className="text-xs text-textMuted">Cancel</button>
          </div>
        )}
      </div>
      <div>
        <p className="text-sm text-textMuted">Role</p>
        <p className="text-base font-medium text-text">{user.role}</p>
      </div>
      <div className="flex gap-3 pt-4">
        <Link href="/orders" className="border border-primary bg-primary px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent">View orders</Link>
        <button type="button" onClick={onLogout} className="border border-border px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-text transition hover:border-primary hover:text-primary">Sign out</button>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-text">Change password</h3>
        {!changing ? (
          <button type="button" onClick={() => setChanging(true)} className="mt-2 text-xs font-semibold text-primary">Change password</button>
        ) : (
          <div className="mt-2 space-y-2">
            <input type="password" placeholder="Current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full border border-border bg-surface px-3 py-2 text-sm text-text outline-none" />
            <input type="password" placeholder="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full border border-border bg-surface px-3 py-2 text-sm text-text outline-none" />
            <div className="flex gap-2">
              <button type="button" onClick={changePassword} className="text-xs font-semibold text-primary">Save</button>
              <button type="button" onClick={() => { setChanging(false); setCurrentPassword(''); setNewPassword(''); }} className="text-xs text-textMuted">Cancel</button>
            </div>
          </div>
        )}
      </div>

      {message && <p className="text-xs text-primary">{message}</p>}
    </div>
  );
}
