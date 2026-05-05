'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle, XCircle, Clock, LogOut, Users, Calendar,
  Phone, Mail, FileText, Eye, User, Trash2, Download,
  Search, TrendingUp, RefreshCw
} from 'lucide-react';
import styles from './admin.module.css';
import { db, auth } from '@/lib/firebase';
import { collection, doc, updateDoc, deleteDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { saveAs } from 'file-saver';
import emailjs from '@emailjs/browser';

interface Booking {
  ref: string;
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  type: string;
  notes: string;
  status: 'pending' | 'approved' | 'declined';
  createdAt: string;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [authError, setAuthError] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'declined'>('all');
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthed(!!user);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authed) return;
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(doc => ({ ref: doc.id, ...doc.data() } as Booking));
      setBookings(data);
    });
    return () => unsub();
  }, [authed]);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, pw);
      setAuthError('');
    } catch (err: any) {
      console.error(err);
      // Show the exact Firebase error message
      setAuthError(err.message || 'Login failed. Please try again.');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const updateStatus = async (ref: string, status: 'approved' | 'declined') => {
    try {
      await updateDoc(doc(db, 'bookings', ref), { status });
      if (selected?.ref === ref) setSelected({ ...selected, status });
      showToast(`Booking ${status} successfully.`);

      // Send status email
      const booking = bookings.find(b => b.ref === ref);
      if (
        booking &&
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_STATUS_TEMPLATE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      ) {
        const isApproved = status === 'approved';
        const typeLabel = booking.type === 'day-tour' ? 'Day Tour' : 'Overnight Stay';
        
        const headerHtml = isApproved 
          ? '<div style="background:#2d6a4f;padding:24px;text-align:center;border-radius:8px 8px 0 0"><h1 style="color:white;margin:0">✅ Booking Approved!</h1></div>'
          : '<div style="background:#991b1b;padding:24px;text-align:center;border-radius:8px 8px 0 0"><h1 style="color:white;margin:0">❌ Booking Declined</h1></div>';

        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          process.env.NEXT_PUBLIC_EMAILJS_STATUS_TEMPLATE_ID,
          {
            headerHtml: headerHtml,
            name: booking.name,
            email: booking.email,
            refNum: booking.ref,
            checkIn: booking.checkIn,
            checkOut: booking.checkOut,
            guests: booking.guests,
            type: typeLabel,
            statusMessage: isApproved
              ? 'Great news! Your booking at Cruz Farm Private Resort has been confirmed! 🌿'
              : `Unfortunately, we are unable to accommodate your booking request for ${booking.checkIn} to ${booking.checkOut} (Ref: ${booking.ref}) at this time. This may be due to availability or capacity constraints. Please feel free to contact us to find an alternative date!`
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        ).catch(err => console.error('Status EmailJS failed:', err));
      }
    } catch (err) {
      showToast('Error updating status.', 'error');
    }
  };

  const deleteBooking = async (ref: string) => {
    try {
      await deleteDoc(doc(db, 'bookings', ref));
      setDeleteConfirm(null);
      if (selected?.ref === ref) setSelected(null);
      showToast('Booking deleted.', 'error');
    } catch (err) {
      showToast('Error deleting booking.', 'error');
    }
  };

  const exportCSV = () => {
    const headers = ['Ref', 'Name', 'Email', 'Phone', 'Type', 'Check-in', 'Check-out', 'Guests', 'Status', 'Submitted'];
    const rows = bookings.map((b) => [
      b.ref, b.name, b.email, b.phone,
      b.type === 'day-tour' ? 'Day Tour' : 'Overnight',
      b.checkIn, b.checkOut, b.guests, b.status,
      new Date(b.createdAt).toLocaleDateString('en-PH'),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    
    // Using file-saver for guaranteed correct filename saving cross-browser
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const filename = `CFR_Bookings_${new Date().toISOString().split('T')[0]}.csv`;
    saveAs(blob, filename);
    
    showToast('Bookings exported as CSV.');
  };

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchFilter = filter === 'all' || b.status === filter;
      const q = search.toLowerCase();
      const matchSearch = !q || b.name.toLowerCase().includes(q) || b.ref.toLowerCase().includes(q) || b.email.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [bookings, filter, search]);

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    approved: bookings.filter((b) => b.status === 'approved').length,
    declined: bookings.filter((b) => b.status === 'declined').length,
  };

  const statusIcon = (s: string) => {
    if (s === 'approved') return <CheckCircle size={16} color="var(--green-light)" />;
    if (s === 'declined') return <XCircle size={16} color="#ef4444" />;
    return <Clock size={16} color="#f59e0b" />;
  };

  if (loading) return null;

  if (!authed) {
    return (
      <div className={styles.loginPage}>
        <div className={styles.loginCard}>
          <img src="/img/LOGO.jpg" alt="Logo" className={styles.loginLogo} />
          <h1 className={styles.loginTitle}>Admin Dashboard</h1>
          <p className={styles.loginSub}>Secure Login Required</p>
          <form onSubmit={login} className={styles.loginForm}>
            <input
              id="admin-email-input"
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setAuthError(''); }}
              className={styles.pwInput}
              autoFocus
              required
            />
            <input
              id="admin-password-input"
              type="password"
              placeholder="Password"
              value={pw}
              onChange={(e) => { setPw(e.target.value); setAuthError(''); }}
              className={`${styles.pwInput} ${authError ? styles.pwError : ''}`}
              required
            />
            {authError && <p className={styles.errorMsg}>{authError}</p>}
            <button type="submit" className="btn-primary" id="admin-login-btn" style={{ width: '100%', justifyContent: 'center' }}>
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* Toast */}
      {toast && (
        <div className={`${styles.toast} ${toast.type === 'error' ? styles.toastError : ''}`}>
          {toast.type === 'success' ? <CheckCircle size={16} /> : <XCircle size={16} />}
          {toast.msg}
        </div>
      )}

      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <img src="/img/LOGO.jpg" alt="Logo" className={styles.sidebarLogoImg} />
          <div>
            <p className={styles.sidebarName}>Cruz&apos;s Farm</p>
            <p className={styles.sidebarSub}>Admin Panel</p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className={styles.statCards}>
          <div className={styles.statCard} data-color="gold">
            <span className={styles.statCardNum}>{counts.all}</span>
            <span className={styles.statCardLabel}>Total</span>
          </div>
          <div className={styles.statCard} data-color="amber">
            <span className={styles.statCardNum}>{counts.pending}</span>
            <span className={styles.statCardLabel}>Pending</span>
          </div>
          <div className={styles.statCard} data-color="green">
            <span className={styles.statCardNum}>{counts.approved}</span>
            <span className={styles.statCardLabel}>Approved</span>
          </div>
          <div className={styles.statCard} data-color="red">
            <span className={styles.statCardNum}>{counts.declined}</span>
            <span className={styles.statCardLabel}>Declined</span>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <p className={styles.filterLabel}>Filter by Status</p>
          {(['all', 'pending', 'approved', 'declined'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`${styles.statBtn} ${filter === f ? styles.activeFilter : ''}`}
              id={`admin-filter-${f}`}
            >
              <span className={styles.statBtnLabel}>{f.charAt(0).toUpperCase() + f.slice(1)}</span>
              <span className={styles.statCount}>{counts[f]}</span>
            </button>
          ))}
        </div>

        <div className={styles.sidebarActions}>
          <button onClick={exportCSV} className={styles.exportBtn} id="admin-export-btn">
            <Download size={15} /> Export CSV
          </button>
          <button onClick={() => window.location.reload()} className={styles.refreshBtn} id="admin-refresh-btn">
            <RefreshCw size={15} /> Refresh
          </button>
          <button onClick={handleLogout} className={styles.logoutBtn} id="admin-logout-btn">
            <LogOut size={15} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <div className={styles.mainHeader}>
          <div>
            <h1 className={styles.mainTitle}>Booking Requests</h1>
            <p className={styles.mainSub}>Manage and respond to all guest reservations</p>
          </div>
          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              id="admin-search"
              type="text"
              placeholder="Search by name, ref, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        {/* Summary bar */}
        {counts.pending > 0 && (
          <div className={styles.alertBar}>
            <TrendingUp size={16} />
            <span>You have <strong>{counts.pending} pending</strong> booking{counts.pending > 1 ? 's' : ''} awaiting review.</span>
            <button onClick={() => setFilter('pending')} className={styles.alertLink}>View pending →</button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <FileText size={48} color="var(--text-muted)" />
            <p>{search ? `No bookings match "${search}".` : 'No bookings found.'}</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Ref #</th>
                  <th>Guest</th>
                  <th>Type</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Guests</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.ref} className={styles.row}>
                    <td className={styles.ref}>{b.ref}</td>
                    <td>
                      <div className={styles.guestName}>{b.name}</div>
                      <div className={styles.guestEmail}>{b.email}</div>
                    </td>
                    <td><span className={styles.typeBadge}>{b.type === 'day-tour' ? 'Day Tour' : 'Overnight'}</span></td>
                    <td className={styles.dateCell}>{b.checkIn}</td>
                    <td className={styles.dateCell}>{b.checkOut}</td>
                    <td><div className={styles.guestsCell}><Users size={14} /> {b.guests}</div></td>
                    <td>
                      <div className={styles.statusBadge} data-status={b.status}>
                        {statusIcon(b.status)}
                        <span>{b.status}</span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <button onClick={() => setSelected(b)} className={styles.viewBtn} id={`admin-view-${b.ref}`} title="View Details">
                          <Eye size={14} />
                        </button>
                        {b.status !== 'approved' && (
                          <button onClick={() => updateStatus(b.ref, 'approved')} className={styles.approveBtn} id={`admin-approve-${b.ref}`} title="Approve">
                            <CheckCircle size={14} />
                          </button>
                        )}
                        {b.status !== 'declined' && (
                          <button onClick={() => updateStatus(b.ref, 'declined')} className={styles.declineBtn} id={`admin-decline-${b.ref}`} title="Decline">
                            <XCircle size={14} />
                          </button>
                        )}
                        <button onClick={() => setDeleteConfirm(b.ref)} className={styles.deleteBtn} id={`admin-delete-${b.ref}`} title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {selected && (
        <div className={styles.modalBackdrop} onClick={() => setSelected(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <h2 className={styles.modalTitle}>Booking Details</h2>
                <p className={styles.modalRef}>{selected.ref}</p>
              </div>
              <button onClick={() => setSelected(null)} className={styles.modalClose}>✕</button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.detailGrid}>
                <div className={styles.detailRow}><User size={16} /><span><strong>Name:</strong> {selected.name}</span></div>
                <div className={styles.detailRow}><Mail size={16} /><span><strong>Email:</strong> {selected.email}</span></div>
                <div className={styles.detailRow}><Phone size={16} /><span><strong>Phone:</strong> {selected.phone}</span></div>
                <div className={styles.detailRow}><Calendar size={16} /><span><strong>Check-in:</strong> {selected.checkIn}</span></div>
                <div className={styles.detailRow}><Calendar size={16} /><span><strong>Check-out:</strong> {selected.checkOut}</span></div>
                <div className={styles.detailRow}><Users size={16} /><span><strong>Guests:</strong> {selected.guests}</span></div>
                <div className={styles.detailRow}><FileText size={16} /><span><strong>Type:</strong> {selected.type === 'day-tour' ? 'Day Tour' : 'Overnight'}</span></div>
                <div className={styles.detailRow}>{statusIcon(selected.status)}<span><strong>Status:</strong> {selected.status}</span></div>
              </div>
              {selected.notes && (
                <div className={styles.notesBox}>
                  <p className={styles.notesLabel}>Special Requests</p>
                  <p className={styles.notesText}>{selected.notes}</p>
                </div>
              )}
            </div>
            <div className={styles.modalFooter}>
              {selected.status !== 'approved' && (
                <button onClick={() => { updateStatus(selected.ref, 'approved'); setSelected(null); }} className={styles.approveBtn} style={{ padding: '10px 20px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <CheckCircle size={16} /> Approve
                </button>
              )}
              {selected.status !== 'declined' && (
                <button onClick={() => { updateStatus(selected.ref, 'declined'); setSelected(null); }} className={styles.declineBtn} style={{ padding: '10px 20px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <XCircle size={16} /> Decline
                </button>
              )}
              <button onClick={() => { setDeleteConfirm(selected.ref); setSelected(null); }} className={styles.deleteBtn} style={{ padding: '10px 20px', borderRadius: '8px', fontSize: '0.9rem' }}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className={styles.modalBackdrop} onClick={() => setDeleteConfirm(null)}>
          <div className={styles.confirmModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.confirmIcon}><Trash2 size={32} /></div>
            <h3 className={styles.confirmTitle}>Delete Booking?</h3>
            <p className={styles.confirmDesc}>
              Are you sure you want to permanently delete booking <strong>{deleteConfirm}</strong>? This action cannot be undone.
            </p>
            <div className={styles.confirmActions}>
              <button onClick={() => setDeleteConfirm(null)} className={styles.cancelBtn}>Cancel</button>
              <button onClick={() => deleteBooking(deleteConfirm)} className={styles.confirmDeleteBtn} id="admin-confirm-delete-btn">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
