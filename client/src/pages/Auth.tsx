import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSession } from '../state/session';

export function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const { login, signup } = useSession();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'login') await login(email, password);
      else await signup(email, password);
      navigate('/profiles');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <header className="auth-header">
        <span className="brand">Nextflix</span>
      </header>
      <div className="auth-body">
        <form className="auth-card" onSubmit={submit}>
          <h1>{mode === 'login' ? 'Sign In' : 'Sign Up'}</h1>
          {error && <div className="auth-error">{error}</div>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Get Started'}
          </button>
          <p className="auth-switch">
            {mode === 'login' ? (
              <>
                New to Nextflix? <Link to="/signup">Sign up now</Link>.
              </>
            ) : (
              <>
                Already have an account? <Link to="/login">Sign in</Link>.
              </>
            )}
          </p>
          <p className="auth-hint">
            Demo account: demo@nextflix.test / password123 — or create your own, accounts are stored locally in SQLite.
          </p>
        </form>
      </div>
    </div>
  );
}
