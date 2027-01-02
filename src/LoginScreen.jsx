import React, { useState } from 'react';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  Moon,
  ShieldAlert,
  Smartphone,
  Sun,
  User,
  UserPlus,
  Wrench,
  Zap
} from 'lucide-react';
import { DEMO_USERS, ROLES, normalizeEmail } from './auth.js';

const ROLE_CARDS = [
  { role: 'engineer', icon: ShieldAlert, desc: 'Approvals, job allocation & safety' },
  { role: 'technician', icon: Smartphone, desc: 'Assigned jobs & LOTO checklist' },
  { role: 'customer', icon: Wrench, desc: 'Book & track electrical services' }
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const MIN_PASSWORD_LENGTH = 6;
const EMPTY_FORM = { name: '', email: '', password: '' };

function validate({ name, email, password }, registering) {
  const errors = {};
  if (registering && !name.trim()) errors.name = 'Enter your full name.';
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email, such as name@example.com.';
  if (!password) errors.password = 'Enter your password.';
  else if (registering && password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return errors;
}

function Field({ id, label, icon: Icon, error, errorCls, inputCls, trailing, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold mb-1">{label}</label>
      <div className="relative">
        <Icon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full pl-10 ${trailing ? 'pr-12' : 'pr-3'} py-2.5 rounded-xl border text-base sm:text-sm outline-none focus:ring-2 focus:ring-amber-500/40 ${inputCls} ${
            error ? 'border-red-500!' : ''
          }`}
          {...inputProps}
        />
        {trailing}
      </div>
      {error && (
        <p id={`${id}-error`} className={`mt-1 text-xs font-medium ${errorCls}`}>{error}</p>
      )}
    </div>
  );
}

export default function LoginScreen({ users, onLogin, onRegister, darkMode, onToggleTheme, theme }) {
  const { bg, card, muted, inputCls } = theme;
  const [role, setRole] = useState('engineer');
  const [registering, setRegistering] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);
  // Field errors appear after the first submit, then update as the user types.
  const [submitted, setSubmitted] = useState(false);
  const [authError, setAuthError] = useState('');

  const errors = submitted ? validate(form, registering) : {};
  const errorCls = darkMode ? 'text-red-400' : 'text-red-600';
  const accentCls = darkMode ? 'text-amber-400' : 'text-amber-700';

  const resetForm = (nextRole, nextRegistering, nextForm = EMPTY_FORM) => {
    setRole(nextRole);
    setRegistering(nextRegistering);
    setForm(nextForm);
    setShowPassword(false);
    setSubmitted(false);
    setAuthError('');
  };

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setAuthError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setAuthError('');
    if (Object.keys(validate(form, registering)).length > 0) return;

    const email = normalizeEmail(form.email);
    const existing = users.find((u) => u.email === email);

    if (registering) {
      if (existing) {
        setAuthError('An account with this email already exists. Sign in instead.');
        return;
      }
      onRegister({ role: 'customer', email, password: form.password, name: form.name.trim() });
      return;
    }

    if (!existing || existing.password !== form.password) {
      setAuthError('Incorrect email or password.');
      return;
    }
    if (existing.role !== role) {
      setAuthError(`This is a ${ROLES[existing.role].label} account. Select ${ROLES[existing.role].label} above to sign in.`);
      return;
    }
    onLogin(existing);
  };

  const SubmitIcon = registering ? UserPlus : LogIn;

  return (
    <div className={`min-h-screen px-4 py-6 sm:py-10 transition-colors duration-200 ${bg}`}>
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className={`p-2.5 rounded-lg border ${card}`}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <header className="text-center mb-7">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
            <Zap className="w-7 h-7" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-balance">
            VoltCraft Services Pvt. Ltd.&nbsp;— ERP &amp; Operations Portal
          </h1>
          <p className={`text-sm mt-2 ${muted}`}>Choose your portal and sign in to continue.</p>
        </header>

        <main>
          <div role="group" aria-label="Choose your portal" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            {ROLE_CARDS.map(({ role: id, icon: Icon, desc }) => {
              const active = role === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    if (!active) resetForm(id, false);
                  }}
                  className={`flex sm:flex-col items-center sm:items-start gap-3 p-3.5 sm:p-4 rounded-2xl border text-left transition-colors ${
                    active
                      ? 'bg-amber-500 border-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : `${card} hover:border-amber-500`
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${active ? '' : accentCls}`} />
                  <span>
                    <span className="block text-sm font-bold">{ROLES[id].label}</span>
                    <span className={`block text-xs mt-0.5 ${active ? 'text-slate-900' : muted}`}>{desc}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} noValidate className={`p-5 sm:p-6 rounded-2xl border space-y-4 ${card}`}>
            <h2 className="font-bold text-lg">
              {registering ? 'Create your customer account' : `Sign in to ${ROLES[role].label}`}
            </h2>

            {authError && (
              <div role="alert" className={`flex items-start gap-2 p-3 rounded-xl border border-red-500/40 bg-red-500/10 text-sm font-medium ${errorCls}`}>
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {registering && (
              <Field
                id="login-name"
                label="Full Name"
                icon={User}
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={updateField('name')}
                error={errors.name}
                errorCls={errorCls}
                inputCls={inputCls}
              />
            )}
            <Field
              id="login-email"
              label="Email"
              icon={Mail}
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={updateField('email')}
              error={errors.email}
              errorCls={errorCls}
              inputCls={inputCls}
            />
            <Field
              id="login-password"
              label="Password"
              icon={Lock}
              type={showPassword ? 'text' : 'password'}
              autoComplete={registering ? 'new-password' : 'current-password'}
              value={form.password}
              onChange={updateField('password')}
              error={errors.password}
              errorCls={errorCls}
              inputCls={inputCls}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className={`absolute right-1 top-1/2 -translate-y-1/2 p-2.5 rounded-lg ${muted}`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg flex items-center justify-center gap-2"
            >
              <SubmitIcon className="w-4 h-4" /> {registering ? 'Register & Sign In' : 'Sign In'}
            </button>

            {role === 'customer' && (
              <button
                type="button"
                onClick={() => resetForm('customer', !registering)}
                className={`w-full py-1 text-sm font-semibold hover:underline ${accentCls}`}
              >
                {registering ? 'Already have an account? Sign in' : 'New customer? Register with email'}
              </button>
            )}
          </form>

          <section className={`mt-4 p-4 rounded-2xl border ${card}`}>
            <h2 className="text-xs font-bold">Demo Credentials (Quick Fill)</h2>
            <p className={`text-xs mt-0.5 mb-3 ${muted}`}>Select an account to fill the form, then sign in.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {DEMO_USERS.map((u) => (
                <button
                  key={u.role}
                  type="button"
                  onClick={() => resetForm(u.role, false, { name: '', email: u.email, password: u.password })}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-colors hover:border-amber-500 ${
                    darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className={`block font-bold ${accentCls}`}>{ROLES[u.role].label}</span>
                  <span className="block mt-1 break-all">{u.email}</span>
                  <span className={`block ${muted}`}>{u.password}</span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
