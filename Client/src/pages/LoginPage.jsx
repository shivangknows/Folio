import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../socket/api';
import { useAuth } from '../context/AuthContext';

// ── Folio Logo (from Create_FOLIO_logo design) ───────────────────────────────
function FolioLogo({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <mask id="fMaskLogin">
          <path d="M 100 160 L 30 40 L 170 40 Z" fill="white" />
          {/* Vertical stem of F */}
          <rect x="75" y="60" width="15" height="70" fill="black" />
          {/* Top horizontal bar */}
          <rect x="75" y="60" width="45" height="12" fill="black" />
          {/* Middle horizontal bar */}
          <rect x="75" y="95" width="35" height="12" fill="black" />
        </mask>
      </defs>
      {/* Upside-down triangle with F carved out */}
      <path
        d="M 100 160 L 30 40 L 170 40 Z"
        fill="#000000"
        mask="url(#fMaskLogin)"
      />
    </svg>
  );
}

// ── Google Icon ───────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
      <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05" />
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.443 2.038.957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z" fill="#EA4335" />
    </svg>
  );
}

// ── Eye Icon (show/hide password) ─────────────────────────────────────────────
function EyeIcon({ visible }) {
  return visible ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22" />
    </svg>
  );
}

// ── Main LoginPage ────────────────────────────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError(''); // clear error on type
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!form.email.trim()) return setError('Please enter your email.');
    if (!form.password) return setError('Please enter your password.');

    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', {
        email: form.email,
        password: form.password,
      });
      login(data.user, data.token); // store in AuthContext + localStorage
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>

      {/* ── Top Nav ── */}
      <header style={styles.header}>
        <div style={styles.headerLogo}>
          <FolioLogo size={32} />
          <span style={styles.headerBrand}>FOLIO</span>
        </div>
        <nav>
          <Link to="/login" style={styles.loginLink}>Log in</Link>
        </nav>
      </header>

      {/* ── Main Card ── */}
      <main style={styles.main}>
        <div style={styles.card}>

          {/* Heading */}
          <div style={styles.cardHeader}>
            <h1 style={styles.h1}>Welcome back</h1>
            <p style={styles.subtitle}>Log in to your Collaborative Editor account.</p>
          </div>

          {/* Error Banner */}
          {error && (
            <div style={styles.errorBanner}>
              <span style={styles.errorText}>{error}</span>
            </div>
          )}

          {/* Google Sign-in */}
          <button
            type="button"
            style={styles.googleBtn}
            onClick={() => alert('Google SSO – connect your auth provider')}
          >
            <GoogleIcon />
            Sign in with Google
          </button>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>OR EMAIL</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={styles.form} noValidate>

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label htmlFor="email" style={styles.label}>Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                style={styles.input}
                onFocus={e => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={e => Object.assign(e.target.style, styles.input)}
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div style={styles.fieldGroup}>
              <div style={styles.labelRow}>
                <label htmlFor="password" style={styles.label}>Password</label>
                <Link to="/forgot-password" style={styles.forgotLink}>Forgot?</Link>
              </div>
              <div style={styles.inputWrap}>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  style={{ ...styles.input, paddingRight: '44px' }}
                  onFocus={e => Object.assign(e.target.style, { ...styles.inputFocus, paddingRight: '44px' })}
                  onBlur={e => Object.assign(e.target.style, { ...styles.input, paddingRight: '44px' })}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  style={styles.eyeBtn}
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label style={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
                style={styles.checkbox}
              />
              <span style={styles.checkboxLabel}>Remember me for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{ ...styles.primaryBtn, ...(loading ? styles.primaryBtnDisabled : {}) }}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span style={styles.spinner} />
                  Logging in…
                </span>
              ) : 'Log in'}
            </button>
          </form>

          {/* Register prompt */}
          <p style={styles.registerPrompt}>
            Don't have an account?{' '}
            <Link to="/register" style={styles.registerLink}>Create an account</Link>
          </p>

        </div>
      </main>

      {/* ── Decorative blobs ── */}
      <div style={styles.blobBottomLeft} />
      <div style={styles.blobTopRight} />

      {/* ── Footer ── */}
      <footer style={styles.footer}>
        <div style={styles.footerLinks}>
          <a href="#" style={styles.footerLink}>Privacy Policy</a>
          <a href="#" style={styles.footerLink}>Terms of Service</a>
          <a href="#" style={styles.footerLink}>Security</a>
          <a href="#" style={styles.footerLink}>Status</a>
        </div>
      </footer>

    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
// Matches the design system from DESIGN.md and RegisterPage.jsx exactly.
const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f7f9fb',
    fontFamily: 'Inter, sans-serif',
    color: '#191c1e',
    position: 'relative',
    overflow: 'hidden',
  },
  // Header
  header: {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 50,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 32px',
    height: '64px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e5e7eb',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  headerLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  headerBrand: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#111827',
    letterSpacing: '-0.01em',
  },
  loginLink: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#004ac6',
    textDecoration: 'none',
    letterSpacing: '0.02em',
  },
  // Main
  main: {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: '96px',
    paddingBottom: '48px',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  // Card
  card: {
    width: '100%',
    maxWidth: '440px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    border: '1px solid rgba(195,198,215,0.3)',
    padding: '40px',
    boxShadow: '0px 2px 8px rgba(0,0,0,0.05)',
  },
  cardHeader: {
    marginBottom: '28px',
  },
  h1: {
    fontSize: '32px',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: '#191c1e',
    margin: '0 0 6px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#434655',
    margin: 0,
    lineHeight: 1.5,
  },
  // Error
  errorBanner: {
    marginBottom: '20px',
    padding: '12px 16px',
    backgroundColor: '#ffdad6',
    borderLeft: '4px solid #ba1a1a',
    borderRadius: '4px',
  },
  errorText: {
    fontSize: '13px',
    color: '#93000a',
    fontWeight: 500,
  },
  // Google Button
  googleBtn: {
    width: '100%',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#434655',
    backgroundColor: '#ffffff',
    border: '1px solid #c3c6d7',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.15s',
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '0.02em',
    marginBottom: '4px',
  },
  // Divider
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    margin: '20px 0',
  },
  dividerLine: {
    flexGrow: 1,
    height: '1px',
    backgroundColor: '#c3c6d7',
  },
  dividerText: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#737686',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    flexShrink: 0,
  },
  // Form
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#737686',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    lineHeight: 1.2,
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotLink: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#004ac6',
    textDecoration: 'none',
    letterSpacing: '0.02em',
  },
  inputWrap: {
    position: 'relative',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#191c1e',
    backgroundColor: '#ffffff',
    border: '1px solid #c3c6d7',
    borderRadius: '4px',
    outline: 'none',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif',
  },
  inputFocus: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#191c1e',
    backgroundColor: '#ffffff',
    border: '1px solid #004ac6',
    borderRadius: '4px',
    outline: 'none',
    boxShadow: '0 0 0 3px rgba(0,74,198,0.1)',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif',
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#737686',
    display: 'flex',
    alignItems: 'center',
    padding: '4px',
  },
  // Remember me
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    marginTop: '-4px',
  },
  checkbox: {
    width: '16px',
    height: '16px',
    accentColor: '#004ac6',
    cursor: 'pointer',
    flexShrink: 0,
  },
  checkboxLabel: {
    fontSize: '14px',
    fontWeight: 400,
    color: '#434655',
    lineHeight: 1.5,
  },
  // Primary Button
  primaryBtn: {
    width: '100%',
    padding: '14px',
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.02em',
    color: '#ffffff',
    backgroundColor: '#004ac6',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.15s, opacity 0.15s',
    fontFamily: 'Inter, sans-serif',
    marginTop: '4px',
  },
  primaryBtnDisabled: {
    backgroundColor: '#6b93d6',
    cursor: 'not-allowed',
  },
  // Spinner
  spinner: {
    display: 'inline-block',
    width: '14px',
    height: '14px',
    border: '2px solid rgba(255,255,255,0.35)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.65s linear infinite',
  },
  // Register prompt
  registerPrompt: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#737686',
    marginTop: '24px',
    marginBottom: 0,
  },
  registerLink: {
    color: '#004ac6',
    fontWeight: 500,
    textDecoration: 'none',
  },
  // Decorative blobs
  blobBottomLeft: {
    position: 'fixed',
    bottom: '-128px',
    left: '-128px',
    width: '384px',
    height: '384px',
    background: 'rgba(0,74,198,0.05)',
    borderRadius: '50%',
    filter: 'blur(64px)',
    pointerEvents: 'none',
    zIndex: -1,
  },
  blobTopRight: {
    position: 'fixed',
    top: '25%',
    right: '-64px',
    width: '256px',
    height: '256px',
    background: 'rgba(148,55,0,0.05)',
    borderRadius: '50%',
    filter: 'blur(64px)',
    pointerEvents: 'none',
    zIndex: -1,
  },
  // Footer
  footer: {
    padding: '32px',
    borderTop: '1px solid #e5e7eb',
    backgroundColor: '#f9fafb',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  footerLinks: {
    display: 'flex',
    gap: '24px',
  },
  footerLink: {
    fontSize: '13px',
    color: '#737686',
    textDecoration: 'none',
  },
};