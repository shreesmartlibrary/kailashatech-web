'use client';
import { useState } from 'react';

export default function EnquiryForm() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState('KailashaTech Library (SaaS & App)');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, email, product, message })
      });
      const data = await res.json();
      if (data?.ok) {
        setStatus({ ok: true, text: data.message });
        setName(''); setMobile(''); setEmail(''); setMessage('');
      } else {
        setStatus({ ok: false, text: data?.message || 'Unable to submit enquiry.' });
      }
    } catch {
      setStatus({ ok: false, text: 'Network error. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ marginTop: '18px', display: 'grid', gap: '10px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
        <input
          type="text" required placeholder="Your Name *" value={name} onChange={(e) => setName(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
        />
        <input
          type="tel" required placeholder="Mobile Number *" value={mobile} onChange={(e) => setMobile(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
        <input
          type="email" placeholder="Email Address (Optional)" value={email} onChange={(e) => setEmail(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
        />
        <select
          value={product} onChange={(e) => setProduct(e.target.value)}
          style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px', background: '#fff' }}
        >
          <option value="KailashaTech Library (SaaS & App)">KailashaTech Library (SaaS &amp; App)</option>
          <option value="AgraSetu Community App">AgraSetu Community App</option>
          <option value="Custom SaaS / Enterprise">Custom SaaS / Enterprise</option>
        </select>
      </div>
      <textarea
        rows={3} placeholder="Tell us about your library / community requirements..." value={message} onChange={(e) => setMessage(e.target.value)}
        style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px', fontFamily: 'inherit' }}
      />
      <button
        type="submit" disabled={busy}
        style={{ background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '10px', padding: '11px 18px', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
      >
        {busy ? 'Sending Enquiry...' : 'Send Enquiry'}
      </button>
      {status && (
        <div style={{
          padding: '10px 12px', borderRadius: '10px', fontSize: '13px', fontWeight: 600,
          background: status.ok ? '#ecfdf5' : '#fef2f2',
          color: status.ok ? '#065f46' : '#991b1b',
          border: `1px solid ${status.ok ? '#a7f3d0' : '#fecaca'}`
        }}>
          {status.text}
        </div>
      )}
    </form>
  );
}
