import { useState, useEffect } from 'react';

const DEMO_PASSWORD = 'osd2026';
const RATE_LIMIT_KEY = 'osd_admin_attempts';
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000;

const STATUS_COLORS: Record<string, string> = {
  new: '#3182CE',
  contacted: '#D97706',
  quoted: '#7C3AED',
  won: '#059669',
  lost: '#DC2626',
};

type Lead = {
  _id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  status: string;
  notes: string;
};

function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="toast" style={{
      position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000,
      background: 'var(--teal)', color: 'var(--paper)', padding: '0.875rem 1.5rem',
      borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
      fontFamily: 'var(--mono)', fontSize: '0.8rem', letterSpacing: '0.08em',
      display: 'flex', gap: '0.75rem', alignItems: 'center',
    }}>
      <span style={{ color: 'var(--brass)' }}>✓</span> {msg}
    </div>
  );
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState('');

  const getRateLimitData = () => {
    try { return JSON.parse(localStorage.getItem(RATE_LIMIT_KEY) || '{"count":0,"since":0}'); }
    catch { return { count: 0, since: 0 }; }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    let rl = getRateLimitData();
    if (now - rl.since > RATE_LIMIT_WINDOW) rl = { count: 0, since: now };
    if (rl.count >= RATE_LIMIT_MAX) { setError('Too many attempts. Try again in 15 minutes.'); return; }
    rl.count++;
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(rl));

    if (pwd === DEMO_PASSWORD) {
      localStorage.setItem('osd_admin_token', 'demo_jwt_' + Date.now());
      onLogin();
    } else {
      setError('Incorrect password.');
      setPwd('');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--plaster)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="blueprint-grid">
      <div style={{ width: '100%', maxWidth: 380, padding: '2.5rem', background: 'var(--paper)', borderRadius: 3, border: '1px solid var(--line)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brass)', marginBottom: '0.5rem' }}>
            OSD Admin
          </div>
          <h1 style={{ fontFamily: 'var(--display)', fontSize: '1.75rem', margin: 0, color: 'var(--ink)' }}>Leads Dashboard</h1>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="pwd" style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', display: 'block', marginBottom: '0.5rem' }}>
              Password
            </label>
            <input
              id="pwd" type="password" value={pwd} onChange={(e) => setPwd(e.target.value)}
              autoFocus required
              style={{
                width: '100%', padding: '0.875rem', background: 'var(--plaster)',
                border: `1.5px solid ${error ? '#E53E3E' : 'var(--line-strong)'}`, borderRadius: 3,
                fontFamily: 'var(--mono)', fontSize: '0.9375rem', color: 'var(--ink)', outline: 'none',
              }}
            />
            {error && <div style={{ color: '#E53E3E', fontSize: '0.75rem', marginTop: '0.5rem', fontFamily: 'var(--mono)' }}>{error}</div>}
          </div>
          <button type="submit" className="btn-solid" style={{
            width: '100%', padding: '0.875rem', background: 'var(--brass)', color: '#fff',
            border: 'none', borderRadius: 3, fontWeight: 600, fontSize: '0.9375rem',
            cursor: 'pointer', letterSpacing: '0.04em',
          }}>
            Sign In
          </button>
        </form>
        <p style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--ink-soft)', textAlign: 'center', fontFamily: 'var(--mono)' }}>
          Demo password: osd2026
        </p>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => !!localStorage.getItem('osd_admin_token'));
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState('');
  const [flashRow, setFlashRow] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const PER_PAGE = 20;

  const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('osd_admin_token') || ''}`,
  });

  const fetchLeads = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch('/api/leads', { headers: authHeaders() });
      if (!res.ok) throw new Error('Failed to fetch leads');
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      console.error(err);
      setLoadError('Could not load leads. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) fetchLeads();
  }, [authed]);

  const filtered = leads.filter((l) => {
    const matchStatus = !statusFilter || l.status === statusFilter;
    const matchSearch = !search || [l.name, l.phone, l.email, l.service, l.message].some((f) => (f || '').toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const counts = { total: leads.length, new: leads.filter(l => l.status === 'new').length, contacted: leads.filter(l => l.status === 'contacted').length, won: leads.filter(l => l.status === 'won').length };

  const updateStatus = async (id: string, status: string) => {
    setLeads((prev) => prev.map((l) => l._id === id ? { ...l, status } : l));
    setFlashRow(id);
    setTimeout(() => setFlashRow(null), 600);
    try {
      await fetch(`/api/leads/${id}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ status }) });
      setToast('Status updated');
    } catch {
      setToast('Failed to update status');
      fetchLeads();
    }
  };

  const updateNotes = (id: string, notes: string) => {
    setLeads((prev) => prev.map((l) => l._id === id ? { ...l, notes } : l));
  };

  const saveNotes = async (id: string, notes: string) => {
    try {
      await fetch(`/api/leads/${id}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ notes }) });
    } catch {
      setToast('Failed to save notes');
    }
  };

  const deleteLead = async (id: string) => {
    try {
      await fetch(`/api/leads/${id}`, { method: 'DELETE', headers: authHeaders() });
      setLeads((prev) => prev.filter((l) => l._id !== id));
      setToast('Lead deleted');
    } catch {
      setToast('Failed to delete lead');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const exportCSV = () => {
    const headers = ['Date', 'Name', 'Phone', 'Email', 'Service', 'Budget', 'Message', 'Status', 'Notes'];
    const rows = leads.map((l) => [l.createdAt, l.name, l.phone, l.email, l.service, l.budget, `"${l.message}"`, l.status, `"${l.notes}"`]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'osd-leads.csv';
    a.click();
  };

  const signOut = () => {
    localStorage.removeItem('osd_admin_token');
    setAuthed(false);
  };

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--plaster)' }} className="blueprint-grid">
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}
      {deleteConfirm !== null && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(32,31,27,0.6)', zIndex: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ background: 'var(--paper)', padding: '2rem', borderRadius: 3, maxWidth: 400, width: '90%' }}>
            <h3 style={{ fontFamily: 'var(--display)', margin: '0 0 1rem' }}>Delete lead?</h3>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.875rem', margin: '0 0 1.5rem' }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ padding: '0.625rem 1.25rem', background: 'none', border: '1.5px solid var(--line-strong)', borderRadius: 3, cursor: 'pointer', fontSize: '0.875rem' }}>Cancel</button>
              <button onClick={() => deleteLead(deleteConfirm!)} style={{ padding: '0.625rem 1.25rem', background: '#E53E3E', color: '#fff', border: 'none', borderRadius: 3, cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '2.5rem clamp(1rem, 3vw, 2rem)' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontFamily: 'var(--display)', fontSize: '2rem', margin: 0, color: 'var(--ink)' }}>Leads</h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button onClick={exportCSV} style={{ padding: '0.5rem 1rem', border: '1.5px solid var(--line-strong)', background: 'none', borderRadius: 3, cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.08em', color: 'var(--ink)' }}>
              Export CSV
            </button>
            <button onClick={signOut} style={{ padding: '0.5rem 1rem', border: '1.5px solid var(--line-strong)', background: 'none', borderRadius: 3, cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.08em', color: 'var(--ink-soft)' }}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary strip */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {[['Total', counts.total, 'var(--ink)'], ['New', counts.new, '#3182CE'], ['Contacted', counts.contacted, '#D97706'], ['Won', counts.won, '#059669']].map(([label, val, color]) => (
            <div key={label as string} style={{ padding: '0.875rem 1.25rem', background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 3 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', marginBottom: '0.25rem' }}>{label}</div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', color: color as string, fontWeight: 500 }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Search name, phone, service…"
            value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{ flex: 1, minWidth: 220, padding: '0.625rem 1rem', border: '1.5px solid var(--line-strong)', borderRadius: 3, fontFamily: 'var(--mono)', fontSize: '0.8125rem', background: 'var(--paper)', color: 'var(--ink)', outline: 'none' }}
          />
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            style={{ padding: '0.625rem 1rem', border: '1.5px solid var(--line-strong)', borderRadius: 3, fontFamily: 'var(--mono)', fontSize: '0.8125rem', background: 'var(--paper)', color: 'var(--ink)', cursor: 'pointer' }}>
            <option value="">All statuses</option>
            {['new', 'contacted', 'quoted', 'won', 'lost'].map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {loading && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--ink-soft)', fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>
            Loading leads…
          </div>
        )}

        {!loading && loadError && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#E53E3E', fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>
            {loadError}
          </div>
        )}

        {!loading && !loadError && (
        <>
        {/* Table */}
        <div style={{ overflowX: 'auto', borderRadius: 3, border: '1px solid var(--line)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--paper)', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--line)', background: 'var(--plaster)' }}>
                {['Date', 'Name', 'Phone', 'Email', 'Service', 'Budget', 'Message', 'Status', 'Notes', ''].map((h) => (
                  <th key={h} style={{ padding: '0.875rem 1rem', textAlign: 'left', fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((lead) => (
                <tr key={lead._id} style={{
                  borderBottom: '1px solid var(--line)',
                  background: flashRow === lead._id ? 'rgba(169,118,61,0.1)' : 'transparent',
                  transition: 'background 0.3s ease',
                }}>
                  <td style={{ padding: '0.875rem 1rem', whiteSpace: 'nowrap', fontFamily: 'var(--mono)', color: 'var(--ink-soft)' }}>{new Date(lead.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '0.875rem 1rem', whiteSpace: 'nowrap', fontWeight: 600, color: 'var(--ink)' }}>{lead.name}</td>
                  <td style={{ padding: '0.875rem 1rem', whiteSpace: 'nowrap' }}><a href={`tel:${lead.phone}`} style={{ color: 'var(--ink)', textDecoration: 'none', fontFamily: 'var(--mono)' }}>{lead.phone}</a></td>
                  <td style={{ padding: '0.875rem 1rem', maxWidth: 140 }}><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>{lead.email || '—'}</span></td>
                  <td style={{ padding: '0.875rem 1rem', whiteSpace: 'nowrap' }}>{lead.service}</td>
                  <td style={{ padding: '0.875rem 1rem', whiteSpace: 'nowrap', fontFamily: 'var(--mono)', color: 'var(--brass)' }}>{lead.budget}</td>
                  <td style={{ padding: '0.875rem 1rem', maxWidth: 180 }}><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block', color: 'var(--ink-soft)' }}>{lead.message}</span></td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead._id, e.target.value)}
                      style={{
                        padding: '0.375rem 0.625rem', border: `1.5px solid ${STATUS_COLORS[lead.status] ?? 'var(--line-strong)'}`,
                        borderRadius: 3, fontFamily: 'var(--mono)', fontSize: '0.7rem',
                        background: 'transparent', color: STATUS_COLORS[lead.status] ?? 'var(--ink)',
                        cursor: 'pointer', fontWeight: 600,
                      }}
                    >
                      {['new', 'contacted', 'quoted', 'won', 'lost'].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '0.875rem 1rem', minWidth: 160 }}>
                    <input
                      value={lead.notes}
                      onChange={(e) => updateNotes(lead._id, e.target.value)}
                      onBlur={(e) => saveNotes(lead._id, e.target.value)}
                      placeholder="Add notes…"
                      style={{ width: '100%', padding: '0.375rem 0.5rem', border: '1px solid var(--line)', borderRadius: 3, fontFamily: 'var(--mono)', fontSize: '0.75rem', background: 'var(--plaster)', color: 'var(--ink)', outline: 'none' }}
                    />
                  </td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <button onClick={() => setDeleteConfirm(lead._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E53E3E', fontSize: '1.1rem', padding: '0.25rem' }} title="Delete lead">
                      ×
                    </button>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={10} style={{ padding: '3rem', textAlign: 'center', color: 'var(--ink-soft)', fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>
                    No leads match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1.5rem' }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '0.5rem 1rem', border: '1.5px solid var(--line-strong)', background: 'none', borderRadius: 3, cursor: page === 1 ? 'default' : 'pointer', fontFamily: 'var(--mono)', fontSize: '0.75rem', opacity: page === 1 ? 0.4 : 1 }}>←</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => setPage(n)} style={{ padding: '0.5rem 0.875rem', border: '1.5px solid', borderColor: page === n ? 'var(--brass)' : 'var(--line-strong)', background: page === n ? 'var(--brass)' : 'none', color: page === n ? '#fff' : 'var(--ink)', borderRadius: 3, cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: '0.75rem' }}>{n}</button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '0.5rem 1rem', border: '1.5px solid var(--line-strong)', background: 'none', borderRadius: 3, cursor: page === totalPages ? 'default' : 'pointer', fontFamily: 'var(--mono)', fontSize: '0.75rem', opacity: page === totalPages ? 0.4 : 1 }}>→</button>
          </div>
        )}
        </>
        )}
      </div>
    </div>
  );
}
