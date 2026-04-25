import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../socket/api';

// ── Folio Logo ────────────────────────────────────────────────────────────────
function FolioLogo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <mask id="fMaskDash">
          <path d="M 100 160 L 30 40 L 170 40 Z" fill="white" />
          <rect x="75" y="60" width="15" height="70" fill="black" />
          <rect x="75" y="60" width="45" height="12" fill="black" />
          <rect x="75" y="95" width="35" height="12" fill="black" />
        </mask>
      </defs>
      <path d="M 100 160 L 30 40 L 170 40 Z" fill="#004ac6" mask="url(#fMaskDash)" />
    </svg>
  );
}

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const Icons = {
  Search: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Document: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  Recent: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Shared: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Trash: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  ),
  Plus: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  MoreVert: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="19" r="1" fill="currentColor" />
    </svg>
  ),
  Grid: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  List: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  Share: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  Delete: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  ),
  Restore: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" /><path d="M3 3v5h5" />
    </svg>
  ),
  Logout: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  NewDoc: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" />
    </svg>
  ),
  X: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Copy: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  ),
};

// ── Doc type icon colors ───────────────────────────────────────────────────────
const DOC_COLORS = [
  { bg: '#eff6ff', color: '#2563eb' },
  { bg: '#f5f3ff', color: '#7c3aed' },
  { bg: '#ecfdf5', color: '#059669' },
  { bg: '#fff7ed', color: '#ea580c' },
  { bg: '#fdf2f8', color: '#db2777' },
  { bg: '#f0fdf4', color: '#16a34a' },
];

function getDocColor(id) {
  return DOC_COLORS[id.charCodeAt(id.length - 1) % DOC_COLORS.length];
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return {
    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  };
}

function getInitials(name = '') {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

// ── Share Modal ────────────────────────────────────────────────────────────────
function ShareModal({ doc, onClose }) {
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const shareLink = `${window.location.origin}/join/${doc._id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>Share "{doc.title}"</h2>
          <button style={styles.iconBtn} onClick={onClose}><Icons.X /></button>
        </div>

        <div style={styles.modalBody}>
          <label style={styles.label}>Invite by email</label>
          <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
            <input
              type="email"
              placeholder="colleague@company.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={styles.input}
            />
            <button
              style={styles.primaryBtn}
              onClick={() => { alert(`Invite sent to ${email}`); setEmail(''); }}
              disabled={!email.trim()}
            >
              Invite
            </button>
          </div>

          <div style={{ marginTop: '24px' }}>
            <label style={styles.label}>Shareable link</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
              <div style={styles.linkBox}>{shareLink}</div>
              <button style={copied ? styles.copiedBtn : styles.outlineBtn} onClick={handleCopy}>
                {copied ? <><Icons.Check /> Copied</> : <><Icons.Copy /> Copy</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── New Document Modal ────────────────────────────────────────────────────────
function NewDocModal({ onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) return;
    setLoading(true);
    await onCreate(title.trim());
    setLoading(false);
    onClose();
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={{ ...styles.modal, maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>New Document</h2>
          <button style={styles.iconBtn} onClick={onClose}><Icons.X /></button>
        </div>
        <div style={styles.modalBody}>
          <label style={styles.label}>Document title</label>
          <input
            type="text"
            placeholder="Untitled Document"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCreate()}
            style={{ ...styles.input, marginTop: '6px' }}
            autoFocus
          />
          <div style={{ display: 'flex', gap: '8px', marginTop: '20px', justifyContent: 'flex-end' }}>
            <button style={styles.outlineBtn} onClick={onClose}>Cancel</button>
            <button style={styles.primaryBtn} onClick={handleCreate} disabled={loading || !title.trim()}>
              {loading ? 'Creating…' : 'Create'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Context Menu (3-dot) ──────────────────────────────────────────────────────
function DocMenu({ doc, onDelete, onShare, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} style={styles.contextMenu}>
      <button style={styles.contextMenuItem} onClick={() => { onShare(doc); onClose(); }}>
        <Icons.Share />
        <span>Share</span>
      </button>
      <div style={styles.contextMenuDivider} />
      <button style={{ ...styles.contextMenuItem, color: '#ba1a1a' }} onClick={() => { onDelete(doc); onClose(); }}>
        <Icons.Delete />
        <span>Move to Trash</span>
      </button>
    </div>
  );
}

// ── Trash Row Menu ─────────────────────────────────────────────────────────────
function TrashMenu({ doc, onRestore, onPermanentDelete, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} style={styles.contextMenu}>
      <button style={styles.contextMenuItem} onClick={() => { onRestore(doc); onClose(); }}>
        <Icons.Restore />
        <span>Restore</span>
      </button>
      <div style={styles.contextMenuDivider} />
      <button style={{ ...styles.contextMenuItem, color: '#ba1a1a' }} onClick={() => { onPermanentDelete(doc); onClose(); }}>
        <Icons.Delete />
        <span>Delete Permanently</span>
      </button>
    </div>
  );
}

// ── Toast Notification ────────────────────────────────────────────────────────
function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div style={styles.toast}>
      <Icons.Check />
      <span>{message}</span>
    </div>
  );
}

// ── Main DashboardPage ─────────────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Data state
  const [documents, setDocuments] = useState([]);
  const [trash, setTrash] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // UI state
  const [activeNav, setActiveNav] = useState('documents'); // 'documents' | 'recent' | 'shared' | 'trash'
  const [viewMode, setViewMode] = useState('list');         // 'list' | 'grid'
  const [search, setSearch] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [shareDoc, setShareDoc] = useState(null);
  const [showNewDoc, setShowNewDoc] = useState(false);
  const [toast, setToast] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  // ── Fetch documents ─────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchDocs = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/documents');
        // Separate active docs from trashed ones
        setDocuments(data.filter(d => !d.deletedAt));
        setTrash(data.filter(d => !!d.deletedAt));
      } catch (err) {
        setError('Failed to load documents. Please refresh.');
      } finally {
        setLoading(false);
      }
    };
    fetchDocs();
  }, []);

  // ── Close user menu on outside click ───────────────────────────────────────
  useEffect(() => {
    const handler = (e) => { if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Create document ─────────────────────────────────────────────────────────
  const handleCreate = async (title) => {
    try {
      const { data } = await api.post('/documents', { title });
      setDocuments(prev => [data, ...prev]);
      setToast(`"${title}" created`);
      navigate(`/editor/${data._id}`);
    } catch {
      setError('Failed to create document.');
    }
  };

  // ── Move to trash ───────────────────────────────────────────────────────────
  const handleDelete = async (doc) => {
    try {
      await api.patch(`/documents/${doc._id}/trash`);
      setDocuments(prev => prev.filter(d => d._id !== doc._id));
      setTrash(prev => [{ ...doc, deletedAt: new Date().toISOString() }, ...prev]);
      setToast(`"${doc.title}" moved to trash`);
    } catch {
      setError('Failed to move document to trash.');
    }
  };

  // ── Restore from trash ──────────────────────────────────────────────────────
  const handleRestore = async (doc) => {
    try {
      await api.patch(`/documents/${doc._id}/restore`);
      setTrash(prev => prev.filter(d => d._id !== doc._id));
      setDocuments(prev => [{ ...doc, deletedAt: null }, ...prev]);
      setToast(`"${doc.title}" restored`);
    } catch {
      setError('Failed to restore document.');
    }
  };

  // ── Permanently delete ──────────────────────────────────────────────────────
  const handlePermanentDelete = async (doc) => {
    if (!window.confirm(`Permanently delete "${doc.title}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/documents/${doc._id}`);
      setTrash(prev => prev.filter(d => d._id !== doc._id));
      setToast(`"${doc.title}" permanently deleted`);
    } catch {
      setError('Failed to delete document.');
    }
  };

  // ── Filter logic ─────────────────────────────────────────────────────────────
  const filtered = (() => {
    const q = search.toLowerCase();
    if (activeNav === 'trash') return trash.filter(d => d.title.toLowerCase().includes(q));
    const base = activeNav === 'shared'
      ? documents.filter(d => d.owner?._id !== user?._id)
      : activeNav === 'recent'
        ? [...documents].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 10)
        : documents;
    return base.filter(d => d.title.toLowerCase().includes(q));
  })();

  // ── Handle logout ────────────────────────────────────────────────────────────
  const handleLogout = () => { logout(); navigate('/login'); };

  const navItems = [
    { key: 'documents', label: 'Documents', Icon: Icons.Document },
    { key: 'recent',    label: 'Recent',    Icon: Icons.Recent },
    { key: 'shared',    label: 'Shared',    Icon: Icons.Shared },
    { key: 'trash',     label: 'Trash',     Icon: Icons.Trash },
  ];

  return (
    <div style={styles.page}>
      {/* ── Top Header ── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <FolioLogo size={32} />
          <span style={styles.brand}>FOLIO</span>
        </div>

        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}><Icons.Search /></span>
          <input
            type="text"
            placeholder="Search documents…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.headerRight} ref={userMenuRef}>
          <button style={styles.avatarBtn} onClick={() => setUserMenuOpen(v => !v)}>
            <span style={styles.avatarCircle}>{getInitials(user?.name || 'U')}</span>
          </button>
          {userMenuOpen && (
            <div style={styles.userMenu}>
              <div style={styles.userMenuInfo}>
                <span style={styles.userMenuName}>{user?.name}</span>
                <span style={styles.userMenuEmail}>{user?.email}</span>
              </div>
              <div style={styles.contextMenuDivider} />
              <button style={{ ...styles.contextMenuItem, color: '#ba1a1a' }} onClick={handleLogout}>
                <Icons.Logout /><span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <div style={styles.body}>
        {/* ── Sidebar ── */}
        <aside style={styles.sidebar}>
          {/* New Document Button */}
          <button style={styles.newDocBtn} onClick={() => setShowNewDoc(true)}>
            <Icons.NewDoc />
            <span>New Document</span>
          </button>

          <nav style={styles.nav}>
            {navItems.map(({ key, label, Icon }) => (
              <button
                key={key}
                style={{ ...styles.navItem, ...(activeNav === key ? styles.navItemActive : {}) }}
                onClick={() => setActiveNav(key)}
              >
                <span style={{ color: activeNav === key ? '#004ac6' : '#737686' }}><Icon /></span>
                <span>{label}</span>
                {key === 'trash' && trash.length > 0 && (
                  <span style={styles.trashBadge}>{trash.length}</span>
                )}
              </button>
            ))}
          </nav>

          {/* User info at bottom */}
          <div style={styles.sidebarFooter}>
            <div style={styles.sidebarAvatarCircle}>{getInitials(user?.name || 'U')}</div>
            <div style={{ overflow: 'hidden' }}>
              <p style={styles.sidebarName}>{user?.name || 'User'}</p>
              <p style={styles.sidebarEmail}>{user?.email || ''}</p>
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main style={styles.main}>
          {/* Error banner */}
          {error && (
            <div style={styles.errorBanner}>
              <span style={styles.errorText}>{error}</span>
              <button style={styles.iconBtn} onClick={() => setError('')}><Icons.X /></button>
            </div>
          )}

          {/* Page Header */}
          <div style={styles.pageHeader}>
            <div>
              <h1 style={styles.h1}>
                {activeNav === 'documents' && 'Documents'}
                {activeNav === 'recent' && 'Recent'}
                {activeNav === 'shared' && 'Shared with me'}
                {activeNav === 'trash' && 'Trash'}
              </h1>
              <p style={styles.pageSubtitle}>
                {activeNav === 'documents' && 'Manage and organize your document library'}
                {activeNav === 'recent' && 'Your 10 most recently updated documents'}
                {activeNav === 'shared' && 'Documents shared with your team'}
                {activeNav === 'trash' && 'Deleted documents — restore or permanently delete'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                style={{ ...styles.viewBtn, ...(viewMode === 'grid' ? styles.viewBtnActive : {}) }}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              ><Icons.Grid /></button>
              <button
                style={{ ...styles.viewBtn, ...(viewMode === 'list' ? styles.viewBtnActive : {}) }}
                onClick={() => setViewMode('list')}
                title="List view"
              ><Icons.List /></button>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div style={styles.centerMsg}>
              <div style={styles.spinner} />
              <span style={{ color: '#737686', marginTop: '16px' }}>Loading documents…</span>
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>
                {activeNav === 'trash' ? <Icons.Trash /> : <Icons.Document />}
              </div>
              <p style={styles.emptyTitle}>
                {activeNav === 'trash' ? 'Trash is empty' : search ? 'No results found' : 'No documents yet'}
              </p>
              <p style={styles.emptySubtitle}>
                {activeNav === 'trash'
                  ? 'Documents you delete will appear here.'
                  : search
                    ? `No documents match "${search}"`
                    : 'Click "New Document" to get started.'}
              </p>
              {!search && activeNav === 'documents' && (
                <button style={{ ...styles.primaryBtn, marginTop: '16px' }} onClick={() => setShowNewDoc(true)}>
                  + New Document
                </button>
              )}
            </div>
          )}

          {/* ── LIST VIEW ── */}
          {!loading && filtered.length > 0 && viewMode === 'list' && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHead}>
                    <th style={{ ...styles.th, textAlign: 'left' }}>Document Name</th>
                    <th style={{ ...styles.th, textAlign: 'left' }}>Owner</th>
                    <th style={{ ...styles.th, textAlign: 'left' }}>Last Edited</th>
                    <th style={{ ...styles.th, width: '60px' }} />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(doc => {
                    const color = getDocColor(doc._id);
                    const { date, time } = formatDate(doc.updatedAt || doc.createdAt);
                    const isMenuOpen = openMenuId === doc._id;
                    return (
                      <tr
                        key={doc._id}
                        style={styles.tableRow}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f7f9fb'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}
                      >
                        <td style={styles.td}>
                          <div
                            style={styles.docNameCell}
                            onClick={() => !isMenuOpen && navigate(`/editor/${doc._id}`)}
                          >
                            <div style={{ ...styles.docIcon, backgroundColor: color.bg, color: color.color }}>
                              <Icons.Document />
                            </div>
                            <div>
                              <p style={styles.docTitle}>{doc.title || 'Untitled'}</p>
                              <p style={styles.docMeta}>
                                {activeNav === 'trash'
                                  ? `Deleted ${formatDate(doc.deletedAt).date}`
                                  : `Edited ${date}`}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td style={styles.td}>
                          <div style={styles.ownerCell}>
                            <div style={styles.ownerAvatar}>
                              {getInitials(doc.owner?.name || user?.name || 'U')}
                            </div>
                            <span style={styles.ownerName}>
                              {doc.owner?._id === user?._id ? 'You' : doc.owner?.name || 'Unknown'}
                            </span>
                          </div>
                        </td>
                        <td style={styles.td}>
                          <p style={styles.dateText}>{date}</p>
                          <p style={styles.timeText}>{time}</p>
                        </td>
                        <td style={{ ...styles.td, position: 'relative', textAlign: 'right' }}>
                          <button
                            style={styles.moreBtn}
                            onClick={e => { e.stopPropagation(); setOpenMenuId(isMenuOpen ? null : doc._id); }}
                          >
                            <Icons.MoreVert />
                          </button>
                          {isMenuOpen && activeNav !== 'trash' && (
                            <DocMenu
                              doc={doc}
                              onDelete={handleDelete}
                              onShare={setShareDoc}
                              onClose={() => setOpenMenuId(null)}
                            />
                          )}
                          {isMenuOpen && activeNav === 'trash' && (
                            <TrashMenu
                              doc={doc}
                              onRestore={handleRestore}
                              onPermanentDelete={handlePermanentDelete}
                              onClose={() => setOpenMenuId(null)}
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ── GRID VIEW ── */}
          {!loading && filtered.length > 0 && viewMode === 'grid' && (
            <div style={styles.grid}>
              {filtered.map(doc => {
                const color = getDocColor(doc._id);
                const { date } = formatDate(doc.updatedAt || doc.createdAt);
                const isMenuOpen = openMenuId === doc._id;
                return (
                  <div
                    key={doc._id}
                    style={styles.gridCard}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.10)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'}
                    onClick={() => !isMenuOpen && navigate(`/editor/${doc._id}`)}
                  >
                    <div style={{ ...styles.gridCardIcon, backgroundColor: color.bg, color: color.color }}>
                      <Icons.Document />
                    </div>
                    <div style={styles.gridCardBody}>
                      <p style={styles.gridCardTitle}>{doc.title || 'Untitled'}</p>
                      <p style={styles.gridCardDate}>{date}</p>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <button
                        style={styles.moreBtn}
                        onClick={e => { e.stopPropagation(); setOpenMenuId(isMenuOpen ? null : doc._id); }}
                      >
                        <Icons.MoreVert />
                      </button>
                      {isMenuOpen && activeNav !== 'trash' && (
                        <DocMenu
                          doc={doc}
                          onDelete={handleDelete}
                          onShare={setShareDoc}
                          onClose={() => setOpenMenuId(null)}
                        />
                      )}
                      {isMenuOpen && activeNav === 'trash' && (
                        <TrashMenu
                          doc={doc}
                          onRestore={handleRestore}
                          onPermanentDelete={handlePermanentDelete}
                          onClose={() => setOpenMenuId(null)}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Document count */}
          {!loading && filtered.length > 0 && (
            <p style={styles.countLabel}>
              Showing {filtered.length} {filtered.length === 1 ? 'document' : 'documents'}
            </p>
          )}
        </main>
      </div>

      {/* ── FAB: Quick Create ── */}
      {activeNav !== 'trash' && (
        <button
          style={styles.fab}
          onClick={() => setShowNewDoc(true)}
          title="New Document"
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,74,198,0.45)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,74,198,0.35)'; }}
        >
          <Icons.Plus />
          <span style={styles.fabTooltip}>Quick Create</span>
        </button>
      )}

      {/* ── Modals ── */}
      {showNewDoc && (
        <NewDocModal onClose={() => setShowNewDoc(false)} onCreate={handleCreate} />
      )}
      {shareDoc && (
        <ShareModal doc={shareDoc} onClose={() => setShareDoc(null)} />
      )}

      {/* ── Toast ── */}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}

      {/* Spinner keyframe */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  // Layout
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f7f9fb',
    fontFamily: 'Inter, sans-serif',
    color: '#191c1e',
  },
  // Header
  header: {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 50,
    height: '64px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e5e7eb',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    gap: '16px',
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 },
  brand: { fontSize: '20px', fontWeight: 700, color: '#111827', letterSpacing: '-0.01em' },
  searchWrap: {
    flex: 1,
    maxWidth: '520px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: '#737686',
    display: 'flex',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '9px 16px 9px 38px',
    fontSize: '14px',
    backgroundColor: '#f2f4f6',
    border: '1px solid transparent',
    borderRadius: '8px',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    color: '#191c1e',
    transition: 'border-color 0.15s, background-color 0.15s',
  },
  headerRight: { position: 'relative', flexShrink: 0 },
  avatarBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  avatarCircle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#004ac6',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 600,
    fontFamily: 'Inter, sans-serif',
    cursor: 'pointer',
  },
  userMenu: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    right: 0,
    minWidth: '200px',
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
    zIndex: 100,
    overflow: 'hidden',
    animation: 'fadeUp 0.15s ease',
  },
  userMenuInfo: { padding: '14px 16px' },
  userMenuName: { display: 'block', fontSize: '14px', fontWeight: 600, color: '#191c1e' },
  userMenuEmail: { display: 'block', fontSize: '12px', color: '#737686', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },

  // Body
  body: { display: 'flex', paddingTop: '64px', minHeight: '100vh' },

  // Sidebar
  sidebar: {
    position: 'fixed',
    top: '64px',
    left: 0,
    width: '240px',
    height: 'calc(100vh - 64px)',
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px 12px',
    gap: '4px',
  },
  newDocBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '12px 16px',
    backgroundColor: '#004ac6',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    marginBottom: '16px',
    transition: 'background-color 0.15s',
    letterSpacing: '0.01em',
  },
  nav: { display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '10px 12px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    fontSize: '14px',
    fontWeight: 500,
    color: '#434655',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'left',
    transition: 'background-color 0.12s',
  },
  navItemActive: {
    backgroundColor: '#eff6ff',
    color: '#004ac6',
  },
  trashBadge: {
    marginLeft: 'auto',
    backgroundColor: '#ffdad6',
    color: '#ba1a1a',
    fontSize: '11px',
    fontWeight: 600,
    padding: '2px 7px',
    borderRadius: '999px',
  },
  sidebarFooter: {
    marginTop: 'auto',
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  sidebarAvatarCircle: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    backgroundColor: '#004ac6',
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  sidebarName: { margin: 0, fontSize: '13px', fontWeight: 600, color: '#191c1e', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  sidebarEmail: { margin: 0, fontSize: '11px', color: '#737686', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },

  // Main
  main: {
    marginLeft: '240px',
    flex: 1,
    padding: '40px 48px',
    minHeight: 'calc(100vh - 64px)',
  },
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '28px',
  },
  h1: { fontSize: '28px', fontWeight: 600, letterSpacing: '-0.02em', color: '#191c1e', margin: '0 0 4px' },
  pageSubtitle: { fontSize: '14px', color: '#737686', margin: 0 },
  viewBtn: {
    padding: '8px',
    border: '1px solid #c3c6d7',
    borderRadius: '6px',
    backgroundColor: '#ffffff',
    color: '#737686',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.12s',
  },
  viewBtnActive: {
    backgroundColor: '#eff6ff',
    color: '#004ac6',
    borderColor: '#004ac6',
  },

  // Error
  errorBanner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    padding: '12px 16px',
    backgroundColor: '#ffdad6',
    borderLeft: '4px solid #ba1a1a',
    borderRadius: '4px',
  },
  errorText: { fontSize: '13px', color: '#93000a', fontWeight: 500 },

  // Table
  tableWrap: {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    border: '1px solid #e5e7eb',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    overflow: 'hidden',
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: {
    backgroundColor: '#f2f4f6',
    borderBottom: '1px solid #e5e7eb',
  },
  th: {
    padding: '12px 20px',
    fontSize: '11px',
    fontWeight: 600,
    color: '#737686',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontFamily: 'Inter, sans-serif',
  },
  tableRow: {
    borderBottom: '1px solid #e5e7eb',
    cursor: 'pointer',
    transition: 'background-color 0.1s',
  },
  td: { padding: '14px 20px', verticalAlign: 'middle' },
  docNameCell: { display: 'flex', alignItems: 'center', gap: '12px' },
  docIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  docTitle: { margin: 0, fontSize: '14px', fontWeight: 600, color: '#191c1e' },
  docMeta: { margin: 0, fontSize: '12px', color: '#737686', marginTop: '2px' },
  ownerCell: { display: 'flex', alignItems: 'center', gap: '8px' },
  ownerAvatar: {
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    backgroundColor: '#d0e1fb',
    color: '#004ac6',
    fontSize: '10px',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  ownerName: { fontSize: '14px', color: '#434655' },
  dateText: { margin: 0, fontSize: '14px', color: '#191c1e' },
  timeText: { margin: 0, fontSize: '12px', color: '#737686' },
  moreBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#737686',
    padding: '6px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.12s, color 0.12s',
  },

  // Context menu
  contextMenu: {
    position: 'absolute',
    top: '100%',
    right: 0,
    minWidth: '168px',
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
    zIndex: 200,
    overflow: 'hidden',
    animation: 'fadeUp 0.12s ease',
  },
  contextMenuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '10px 14px',
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '14px',
    color: '#191c1e',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'left',
    transition: 'background-color 0.1s',
  },
  contextMenuDivider: { height: '1px', backgroundColor: '#e5e7eb', margin: '2px 0' },

  // Grid
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '16px',
  },
  gridCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    padding: '20px 16px 16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    transition: 'box-shadow 0.2s',
    position: 'relative',
  },
  gridCardIcon: {
    width: '44px',
    height: '44px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridCardBody: { flex: 1 },
  gridCardTitle: { margin: 0, fontSize: '14px', fontWeight: 600, color: '#191c1e', wordBreak: 'break-word' },
  gridCardDate: { margin: '4px 0 0', fontSize: '12px', color: '#737686' },

  // Modals
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(25,28,30,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 300,
    animation: 'fadeUp 0.15s ease',
  },
  modal: {
    width: '100%',
    maxWidth: '480px',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
    overflow: 'hidden',
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px 16px',
    borderBottom: '1px solid #e5e7eb',
  },
  modalTitle: { margin: 0, fontSize: '18px', fontWeight: 600, color: '#191c1e' },
  modalBody: { padding: '24px' },

  // Form elements
  label: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#737686',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  input: {
    flex: 1,
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    border: '1px solid #c3c6d7',
    borderRadius: '6px',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    color: '#191c1e',
    boxSizing: 'border-box',
  },
  primaryBtn: {
    padding: '10px 20px',
    fontSize: '13px',
    fontWeight: 600,
    color: '#ffffff',
    backgroundColor: '#004ac6',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    flexShrink: 0,
    letterSpacing: '0.01em',
    transition: 'background-color 0.15s',
  },
  outlineBtn: {
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#434655',
    backgroundColor: '#ffffff',
    border: '1px solid #c3c6d7',
    borderRadius: '6px',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexShrink: 0,
    transition: 'background-color 0.12s',
  },
  copiedBtn: {
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#059669',
    backgroundColor: '#ecfdf5',
    border: '1px solid #6ee7b7',
    borderRadius: '6px',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexShrink: 0,
  },
  linkBox: {
    flex: 1,
    padding: '10px 12px',
    backgroundColor: '#f2f4f6',
    border: '1px solid #e5e7eb',
    borderRadius: '6px',
    fontSize: '12px',
    color: '#737686',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  iconBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#737686',
    padding: '4px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
  },

  // FAB
  fab: {
    position: 'fixed',
    bottom: '32px',
    right: '32px',
    width: '54px',
    height: '54px',
    backgroundColor: '#004ac6',
    color: '#ffffff',
    border: 'none',
    borderRadius: '50%',
    boxShadow: '0 4px 20px rgba(0,74,198,0.35)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 50,
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  fabTooltip: {
    position: 'absolute',
    right: 'calc(100% + 12px)',
    backgroundColor: '#2d3133',
    color: '#eff1f3',
    fontSize: '12px',
    fontWeight: 500,
    padding: '5px 10px',
    borderRadius: '5px',
    whiteSpace: 'nowrap',
    opacity: 0,
    pointerEvents: 'none',
    fontFamily: 'Inter, sans-serif',
  },

  // Empty state
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 24px',
    textAlign: 'center',
  },
  emptyIcon: {
    width: '56px',
    height: '56px',
    backgroundColor: '#eceef0',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#737686',
    marginBottom: '16px',
  },
  emptyTitle: { fontSize: '18px', fontWeight: 600, color: '#191c1e', margin: '0 0 8px' },
  emptySubtitle: { fontSize: '14px', color: '#737686', margin: 0 },

  // Loading
  centerMsg: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 24px',
  },
  spinner: {
    width: '28px',
    height: '28px',
    border: '3px solid #e5e7eb',
    borderTopColor: '#004ac6',
    borderRadius: '50%',
    animation: 'spin 0.65s linear infinite',
  },

  // Count label
  countLabel: {
    marginTop: '20px',
    fontSize: '13px',
    color: '#737686',
    textAlign: 'right',
  },

  // Toast
  toast: {
    position: 'fixed',
    bottom: '32px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#2d3133',
    color: '#eff1f3',
    padding: '12px 20px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    zIndex: 400,
    boxShadow: '0 4px 20px rgba(0,0,0,0.18)',
    animation: 'fadeUp 0.2s ease',
    fontFamily: 'Inter, sans-serif',
    whiteSpace: 'nowrap',
  },
};