import { FormEvent, useEffect, useState } from 'react';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onLoginSuccess: (displayName: string) => void;
}

export function AuthModal({ open, onClose, onLoginSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    const displayName =
      mode === 'signup'
        ? name.trim().split(' ')[0]
        : email.trim().split('@')[0];
    onLoginSuccess(displayName);
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242029]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="relative w-full max-w-md bg-[#FFFFFF] border border-[#E8DFD5] rounded-xl p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute right-4 top-4 w-9 h-9 rounded-md text-[#5E5766] hover:bg-[#F6EDE2] hover:text-[#242029] cursor-pointer"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-8 h-8 rounded-lg bg-[#FCE8DC] text-[#8C472D] inline-flex items-center justify-center">
            <i className="fa-solid fa-paw text-sm" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-semibold text-[#242029]">
            Pawfect
          </span>
        </div>

        <h2
          id="auth-modal-title"
          className="font-display text-2xl font-semibold text-[#242029] mb-1"
        >
          {mode === 'login' ? 'Welcome back' : 'Create an account'}
        </h2>
        <p className="text-sm text-[#5E5766] mb-6">
          {mode === 'login'
            ? 'Sign in to keep track of saved items and repeat orders.'
            : 'Join Pawfect for faster checkout and grooming reminders.'}
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-[13px] font-medium text-[#242029] mb-1"
              >
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-[13px] font-medium text-[#242029] mb-1"
            >
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-[13px] font-medium text-[#242029] mb-1"
            >
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-[13px] text-[#B8432E] font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors cursor-pointer"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-[13px] text-[#5E5766] mt-5">
          {mode === 'login' ? 'New to Pawfect? ' : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setError('');
            }}
            className="font-semibold text-[#2E5E4E] hover:underline cursor-pointer"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}
