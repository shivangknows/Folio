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
        <mask id="fMask">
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
        mask="url(#fMask)"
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

// ── Info Icon ─────────────────────────────────────────────────────────────────
function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#004ac6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '1px' }}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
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

// ── Main RegisterPage ─────────────────────────────────────────────────────────
export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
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
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!form.email.trim()) return setError('Please enter your email.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');

    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      login(data.user, data.token); // store in AuthContext + localStorage
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
            <h1 style={styles.h1}>Create your account</h1>
            <p style={styles.subtitle}>Join Folio for high-output document & collaboration</p>
          </div>

          {/* Error Banner */}
          {error && (
            <div style={styles.errorBanner}>
              <span style={styles.errorText}>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={styles.form}>

            {/* Name */}
            <div style={styles.fieldGroup}>
              <label htmlFor="name" style={styles.label}>Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Username"
                value={form.name}
                onChange={handleChange}
                style={styles.input}
                onFocus={e => Object.assign(e.target.style, styles.inputFocus)}
                onBlur={e => Object.assign(e.target.style, styles.input)}
                autoComplete="name"
              />
            </div>

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label htmlFor="email" style={styles.label}>Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="e-mail"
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
              <label htmlFor="password" style={styles.label}>Password</label>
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
                  autoComplete="new-password"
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

            {/* Confirm Password */}
            <div style={styles.fieldGroup}>
              <label htmlFor="confirmPassword" style={styles.label}>Confirm Password</label>
              <div style={styles.inputWrap}>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  style={{ ...styles.input, paddingRight: '44px' }}
                  onFocus={e => Object.assign(e.target.style, { ...styles.inputFocus, paddingRight: '44px' })}
                  onBlur={e => Object.assign(e.target.style, { ...styles.input, paddingRight: '44px' })}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(v => !v)}
                  style={styles.eyeBtn}
                  tabIndex={-1}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon visible={showConfirm} />
                </button>
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              style={{ ...styles.primaryBtn, ...(loading ? styles.primaryBtnDisabled : {}) }}
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>or</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Google Sign-up */}
          <button style={styles.googleBtn}>
            <GoogleIcon />
            Sign up with Google
          </button>

          {/* Info note */}
          <div style={styles.infoBox}>
            <InfoIcon />
            <p style={styles.infoText}>
              After clicking Register, we'll send a verification link to your email to activate your workspace.
            </p>
          </div>

          {/* Already have account */}
          <p style={styles.loginPrompt}>
            Already have an account?{' '}
            <Link to="/login" style={styles.loginPromptLink}>Log in</Link>
          </p>

        </div>
      </main>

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
// Inline styles keep this self-contained — no Tailwind config needed.
// Matches the design system from DESIGN.md exactly.
const styles = {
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
    paddingTop: '80px',
    paddingBottom: '40px',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  card: {
    width: '100%',
    maxWidth: '440px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    border: '1px solid #e5e7eb',
    padding: '40px',
    boxShadow: '0px 2px 8px rgba(0,0,0,0.05)',
  },
  cardHeader: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  h1: {
    fontSize: '32px',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: '#191c1e',
    margin: '0 0 8px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#434655',
    margin: 0,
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
    transition: 'background-color 0.15s',
    fontFamily: 'Inter, sans-serif',
    marginTop: '4px',
  },
  primaryBtnDisabled: {
    backgroundColor: '#6b93d6',
    cursor: 'not-allowed',
  },
  // Divider
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    margin: '28px 0',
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
    color: '#191c1e',
    backgroundColor: '#ffffff',
    border: '1px solid #c3c6d7',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.15s',
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '0.02em',
  },
  // Info box
  infoBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    marginTop: '28px',
    padding: '14px 16px',
    backgroundColor: 'rgba(208,225,251,0.3)',
    borderLeft: '4px solid #2563eb',
    borderRadius: '4px',
  },
  infoText: {
    fontSize: '13px',
    color: '#434655',
    lineHeight: 1.6,
    margin: 0,
  },
  // Login prompt
  loginPrompt: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#737686',
    marginTop: '24px',
    marginBottom: 0,
  },
  loginPromptLink: {
    color: '#004ac6',
    fontWeight: 500,
    textDecoration: 'none',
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