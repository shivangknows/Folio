 import { useState } from 'react';
 import { Link, useNavigate } from 'react-router-dom';
 import { GoogleLogin } from "@react-oauth/google";
 import api from '../socket/api';
 import { useAuth } from '../context/AuthContext';
 
 // ── Folio Logo ────────────────────────────────────────────────────────────────
 function FolioLogo({ size = 32 }) {
   return (
     <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
       <defs>
         <mask id="fMask">
           <path d="M 100 160 L 30 40 L 170 40 Z" fill="white" />
           <rect x="75" y="60" width="15" height="70" fill="black" />
           <rect x="75" y="60" width="45" height="12" fill="black" />
           <rect x="75" y="95" width="35" height="12" fill="black" />
         </mask>
       </defs>
       <path d="M 100 160 L 30 40 L 170 40 Z" fill="#000000" mask="url(#fMask)" />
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
 
 // ── Eye Icon ──────────────────────────────────────────────────────────────────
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
 
 // ── RegisterPage ──────────────────────────────────────────────────────────────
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
     if (error) setError('');
   };
 
   const handleSubmit = async (e) => {
     e.preventDefault();
     setError('');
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
       login(data.user, data.token);
       navigate('/dashboard');
     } catch (err) {
       setError(err.response?.data?.message || 'Registration failed. Please try again.');
     } finally {
       setLoading(false);
     }
   };
 
   // ── Google OAuth handlers ─────────────────────────────────────────────────
   const handleGoogleSuccess = async (credentialResponse) => {
     setError('');
     try {
       const { data } = await api.post('/auth/google', {
         credential: credentialResponse.credential,
       });
       login(data.user, data.token);
       navigate('/dashboard');
     } catch (err) {
       setError(err.response?.data?.message || 'Google sign-up failed. Please try again.');
     }
   };
 
   const handleGoogleError = () => {
     setError('Google sign-up was cancelled or failed. Please try again.');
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
 
           <div style={styles.cardHeader}>
             <h1 style={styles.h1}>Create your account</h1>
             <p style={styles.subtitle}>Join Folio for high-output document & collaboration</p>
           </div>
 
           {error && (
             <div style={styles.errorBanner}>
               <span style={styles.errorText}>{error}</span>
             </div>
           )}
 
           <form onSubmit={handleSubmit} style={styles.form}>
 
             <div style={styles.fieldGroup}>
               <label htmlFor="name" style={styles.label}>Full Name</label>
               <input id="name" name="name" type="text" placeholder="Username"
                 value={form.name} onChange={handleChange} style={styles.input}
                 onFocus={e => Object.assign(e.target.style, styles.inputFocus)}
                 onBlur={e => Object.assign(e.target.style, styles.input)}
                 autoComplete="name" />
             </div>
 
             <div style={styles.fieldGroup}>
               <label htmlFor="email" style={styles.label}>Email Address</label>
               <input id="email" name="email" type="email" placeholder="e-mail"
                 value={form.email} onChange={handleChange} style={styles.input}
                 onFocus={e => Object.assign(e.target.style, styles.inputFocus)}
                 onBlur={e => Object.assign(e.target.style, styles.input)}
                 autoComplete="email" />
             </div>
 
             <div style={styles.fieldGroup}>
               <label htmlFor="password" style={styles.label}>Password</label>
               <div style={styles.inputWrap}>
                 <input id="password" name="password"
                   type={showPassword ? 'text' : 'password'} placeholder="••••••••"
                   value={form.password} onChange={handleChange}
                   style={{ ...styles.input, paddingRight: '44px' }}
                   onFocus={e => Object.assign(e.target.style, { ...styles.inputFocus, paddingRight: '44px' })}
                   onBlur={e => Object.assign(e.target.style, { ...styles.input, paddingRight: '44px' })}
                   autoComplete="new-password" />
                 <button type="button" onClick={() => setShowPassword(v => !v)}
                   style={styles.eyeBtn} tabIndex={-1}
                   aria-label={showPassword ? 'Hide password' : 'Show password'}>
                   <EyeIcon visible={showPassword} />
                 </button>
               </div>
             </div>
 
             <div style={styles.fieldGroup}>
               <label htmlFor="confirmPassword" style={styles.label}>Confirm Password</label>
               <div style={styles.inputWrap}>
                 <input id="confirmPassword" name="confirmPassword"
                   type={showConfirm ? 'text' : 'password'} placeholder="••••••••"
                   value={form.confirmPassword} onChange={handleChange}
                   style={{ ...styles.input, paddingRight: '44px' }}
                   onFocus={e => Object.assign(e.target.style, { ...styles.inputFocus, paddingRight: '44px' })}
                   onBlur={e => Object.assign(e.target.style, { ...styles.input, paddingRight: '44px' })}
                   autoComplete="new-password" />
                 <button type="button" onClick={() => setShowConfirm(v => !v)}
                   style={styles.eyeBtn} tabIndex={-1}
                   aria-label={showConfirm ? 'Hide password' : 'Show password'}>
                   <EyeIcon visible={showConfirm} />
                 </button>
               </div>
             </div>
 
             <button type="submit" disabled={loading}
               style={{ ...styles.primaryBtn, ...(loading ? styles.primaryBtnDisabled : {}) }}>
               {loading ? 'Creating account...' : 'Register'}
             </button>
           </form>
 
           {/* Divider */}
           <div style={styles.divider}>
             <div style={styles.dividerLine} />
             <span style={styles.dividerText}>or</span>
             <div style={styles.dividerLine} />
           </div>
 
           {/* ── Google Sign-up — now actually wired up ── */}
           <div style={styles.googleWrap}>
             <GoogleLogin
               onSuccess={handleGoogleSuccess}
               onError={handleGoogleError}
               text="signup_with"
               shape="rectangular"
               theme="outline"
               size="large"
               width="360"
               logo_alignment="center"
             />
           </div>
 
           <div style={styles.infoBox}>
             <InfoIcon />
             <p style={styles.infoText}>
               After clicking Register, we'll send a verification link to your email to activate your workspace.
             </p>
           </div>
 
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
 
 // ── Styles — exactly as you had them ─────────────────────────────────────────
 const styles = {
   page: { minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f7f9fb', fontFamily: 'Inter, sans-serif', color: '#191c1e' },
   header: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 32px', height: '64px', backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' },
   headerLogo: { display: 'flex', alignItems: 'center', gap: '8px' },
   headerBrand: { fontSize: '20px', fontWeight: 700, color: '#111827', letterSpacing: '-0.01em' },
   loginLink: { fontSize: '14px', fontWeight: 500, color: '#004ac6', textDecoration: 'none', letterSpacing: '0.02em' },
   main: { flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px', paddingBottom: '40px', paddingLeft: '16px', paddingRight: '16px' },
   card: { width: '100%', maxWidth: '440px', backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e5e7eb', padding: '40px', boxShadow: '0px 2px 8px rgba(0,0,0,0.05)' },
   cardHeader: { textAlign: 'center', marginBottom: '32px' },
   h1: { fontSize: '32px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.2, color: '#191c1e', margin: '0 0 8px' },
   subtitle: { fontSize: '14px', color: '#434655', margin: 0 },
   errorBanner: { marginBottom: '20px', padding: '12px 16px', backgroundColor: '#ffdad6', borderLeft: '4px solid #ba1a1a', borderRadius: '4px' },
   errorText: { fontSize: '13px', color: '#93000a', fontWeight: 500 },
   form: { display: 'flex', flexDirection: 'column', gap: '20px' },
   fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
   label: { fontSize: '12px', fontWeight: 500, color: '#737686', textTransform: 'uppercase', letterSpacing: '0.08em', lineHeight: 1.2 },
   inputWrap: { position: 'relative' },
   input: { width: '100%', padding: '12px 16px', fontSize: '14px', color: '#191c1e', backgroundColor: '#ffffff', border: '1px solid #c3c6d7', borderRadius: '4px', outline: 'none', transition: 'border-color 0.15s, box-shadow 0.15s', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' },
   inputFocus: { width: '100%', padding: '12px 16px', fontSize: '14px', color: '#191c1e', backgroundColor: '#ffffff', border: '1px solid #004ac6', borderRadius: '4px', outline: 'none', boxShadow: '0 0 0 3px rgba(0,74,198,0.1)', transition: 'border-color 0.15s, box-shadow 0.15s', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif' },
   eyeBtn: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#737686', display: 'flex', alignItems: 'center', padding: '4px' },
   primaryBtn: { width: '100%', padding: '14px', fontSize: '13px', fontWeight: 500, letterSpacing: '0.02em', color: '#ffffff', backgroundColor: '#004ac6', border: 'none', borderRadius: '8px', cursor: 'pointer', transition: 'background-color 0.15s', fontFamily: 'Inter, sans-serif', marginTop: '4px' },
   primaryBtnDisabled: { backgroundColor: '#6b93d6', cursor: 'not-allowed' },
   divider: { display: 'flex', alignItems: 'center', gap: '16px', margin: '28px 0' },
   dividerLine: { flexGrow: 1, height: '1px', backgroundColor: '#c3c6d7' },
   dividerText: { fontSize: '12px', fontWeight: 500, color: '#737686', textTransform: 'uppercase', letterSpacing: '0.08em' },
   googleWrap: { display: 'flex', justifyContent: 'center' },
   infoBox: { display: 'flex', alignItems: 'flex-start', gap: '12px', marginTop: '28px', padding: '14px 16px', backgroundColor: 'rgba(208,225,251,0.3)', borderLeft: '4px solid #2563eb', borderRadius: '4px' },
   infoText: { fontSize: '13px', color: '#434655', lineHeight: 1.6, margin: 0 },
   loginPrompt: { textAlign: 'center', fontSize: '13px', color: '#737686', marginTop: '24px', marginBottom: 0 },
   loginPromptLink: { color: '#004ac6', fontWeight: 500, textDecoration: 'none' },
   footer: { padding: '32px', borderTop: '1px solid #e5e7eb', backgroundColor: '#f9fafb', display: 'flex', justifyContent: 'flex-end' },
   footerLinks: { display: 'flex', gap: '24px' },
   footerLink: { fontSize: '13px', color: '#737686', textDecoration: 'none' },
 };
 