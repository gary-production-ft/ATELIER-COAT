import { useState, useEffect, useCallback } from 'react';
import { Lock, LogOut, Mail, MessageCircle, Calendar, RefreshCw } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

interface EnquiryRecord {
  _id: string;
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  propertyType: string;
  paintingType: string;
  city: string;
  locality: string;
  schedule: string;
  status: 'new' | 'pending' | 'contacted' | 'quotation_sent' | 'completed';
  notes: string;
  appointmentDate?: string;
  images: string[];
  message?: string;
  createdAt: string;
}

const STATUS_OPTIONS = ['new', 'pending', 'contacted', 'quotation_sent', 'completed'] as const;

export function AdminDashboard() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('atelier_admin_token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const fetchEnquiries = useCallback(async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/enquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        localStorage.removeItem('atelier_admin_token');
        setToken(null);
        return;
      }
      const json = await res.json();
      setEnquiries(json.enquiries || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchEnquiries(token);
    }
  }, [token, fetchEnquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (!res.ok) {
      setAuthError(json.message || 'Login failed');
      return;
    }
    localStorage.setItem('atelier_admin_token', json.token);
    setToken(json.token);
  };

  const updateEnquiry = async (id: string, patch: { status?: string; notes?: string }) => {
    if (!token) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const json = await res.json();
      setEnquiries((prev) => prev.map((e) => (e._id === id ? json.enquiry : e)));
      if (selected?._id === id) setSelected(json.enquiry);
      setActionMsg('Updated successfully.');
    }
  };

  const sendFollowUp = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/enquiries/${id}/follow-up`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });
    const json = await res.json();
    setActionMsg(json.sent ? 'Follow-up email sent.' : `Email not sent: ${json.reason}`);
  };

  const scheduleAppointment = async (id: string) => {
    if (!token) return;
    const date = window.prompt('Enter site inspection date & time (e.g. 28 Dec, 11:00 AM):');
    if (!date) return;
    const res = await fetch(`/api/admin/enquiries/${id}/appointment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ appointmentDate: date }),
    });
    const json = await res.json();
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e._id === id ? json.enquiry : e)));
      if (selected?._id === id) setSelected(json.enquiry);
      setActionMsg(
        json.emailSent
          ? 'Appointment scheduled & confirmation email sent.'
          : 'Appointment saved (email not configured).',
      );
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-[#F1EBDD] flex items-center justify-center p-5">
        <form
          onSubmit={handleLogin}
          className="bg-[#FFFFFF] border border-[#252725]/15 rounded-sm p-8 w-full max-w-md space-y-5"
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#A65F40]">
            <Lock className="w-4 h-4" />
            Admin Lead Management
          </div>
          <h1 className="font-display font-bold text-2xl uppercase text-[#252725]">
            Studio Sign In
          </h1>
          <input
            type="email"
            required
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-[#252725]/20 rounded-sm text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-[#252725]/20 rounded-sm text-sm"
          />
          {authError && <p className="text-xs text-[#A65F40]">{authError}</p>}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#252725] text-[#F1EBDD] text-xs font-semibold tracking-[0.18em] uppercase rounded-sm hover:bg-[#A65F40] transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  const counts = {
    total: enquiries.length,
    new: enquiries.filter((e) => e.status === 'new').length,
    pending: enquiries.filter((e) => e.status === 'pending').length,
    contacted: enquiries.filter((e) => e.status === 'contacted').length,
    quotation_sent: enquiries.filter((e) => e.status === 'quotation_sent').length,
    completed: enquiries.filter((e) => e.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-[#F1EBDD] text-[#252725] p-5 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252725]/15 pb-5">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A65F40]">
              Atelier Coat
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl uppercase">
              Lead Management Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fetchEnquiries(token)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#252725]/20 text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:border-[#A65F40] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem('atelier_admin_token');
                setToken(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#252725] text-[#F1EBDD] text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-[#A65F40] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            ['Total Enquiries', counts.total],
            ['New', counts.new],
            ['Pending', counts.pending],
            ['Contacted', counts.contacted],
            ['Quotations Sent', counts.quotation_sent],
            ['Completed', counts.completed],
          ].map(([label, val]) => (
            <div key={String(label)} className="bg-[#FFFFFF] border border-[#252725]/12 p-4 rounded-sm">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-[#252725]/60">
                {label}
              </span>
              <span className="font-display font-bold text-2xl text-[#252725] mt-1 block">
                {val}
              </span>
            </div>
          ))}
        </div>

        {actionMsg && (
          <div className="bg-[#FFFFFF] border border-[#A65F40]/40 px-4 py-3 rounded-sm text-xs flex items-center justify-between">
            <span>{actionMsg}</span>
            <button type="button" onClick={() => setActionMsg(null)} className="underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Leads Table + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#252725]/12 rounded-sm overflow-hidden">
            {enquiries.length === 0 ? (
              <p className="p-8 text-sm text-[#252725]/65">No enquiries yet.</p>
            ) : (
              <div className="divide-y divide-[#252725]/10">
                {enquiries.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => setSelected(item)}
                    className={`w-full text-left p-5 hover:bg-[#F1EBDD]/50 transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                      selected?._id === item._id ? 'bg-[#F1EBDD]/70' : ''
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A65F40]">
                        {item.reference}
                      </span>
                      <p className="font-semibold text-sm text-[#252725]">{item.fullName}</p>
                      <p className="text-xs text-[#252725]/65">
                        {item.paintingType} &bull; {item.locality}, {item.city}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] bg-[#E5DEC9] rounded-sm">
                      {item.status.replace('_', ' ')}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#252725]/12 rounded-sm p-6">
            {selected ? (
              <div className="space-y-5">
                <div className="border-b border-[#252725]/10 pb-4">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#A65F40]">
                    {selected.reference}
                  </span>
                  <h2 className="font-display font-bold text-xl uppercase mt-1">
                    {selected.fullName}
                  </h2>
                  <p className="text-xs text-[#252725]/70 mt-1">
                    {selected.phone} &bull; {selected.email}
                  </p>
                </div>

                <div className="text-xs space-y-1.5">
                  <p>
                    <strong>Property:</strong> {selected.propertyType} ({selected.paintingType})
                  </p>
                  <p>
                    <strong>Location:</strong> {selected.locality}, {selected.city}
                  </p>
                  <p>
                    <strong>Schedule:</strong> {selected.schedule}
                  </p>
                  {selected.appointmentDate && (
                    <p className="text-[#A65F40] font-semibold">
                      Site Inspection: {selected.appointmentDate}
                    </p>
                  )}
                  {selected.message && (
                    <p>
                      <strong>Message:</strong> {selected.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em]">
                    Status
                  </label>
                  <select
                    value={selected.status}
                    onChange={(e) => updateEnquiry(selected._id, { status: e.target.value })}
                    className="w-full px-3 py-2 border border-[#252725]/20 rounded-sm text-sm"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s.replace('_', ' ').toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em]">
                    Internal Notes
                  </label>
                  <textarea
                    rows={3}
                    value={selected.notes}
                    onChange={(e) =>
                      setSelected({ ...selected, notes: e.target.value })
                    }
                    onBlur={() => updateEnquiry(selected._id, { notes: selected.notes })}
                    placeholder="Add internal notes..."
                    className="w-full px-3 py-2 border border-[#252725]/20 rounded-sm text-sm"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${selected.fullName}, following up on your painting enquiry ${selected.reference}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#252725] text-[#F1EBDD] text-xs font-semibold uppercase rounded-sm hover:bg-[#A65F40]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => sendFollowUp(selected._id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#252725]/20 text-xs font-semibold uppercase rounded-sm hover:border-[#A65F40] cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Follow-Up Email
                  </button>
                  <button
                    type="button"
                    onClick={() => scheduleAppointment(selected._id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#252725]/20 text-xs font-semibold uppercase rounded-sm hover:border-[#A65F40] cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Schedule Visit
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#252725]/60">Select an enquiry to view details.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
