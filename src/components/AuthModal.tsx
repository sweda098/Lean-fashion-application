import { useState } from 'react';
import { X } from 'lucide-react';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => boolean;
  onSignup: (name: string, email: string, password: string, role: UserRole) => boolean;
}

export function AuthModal({ isOpen, onClose, onLogin, onSignup }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (mode === 'login') {
      const success = onLogin(email, password);
      if (success) {
        onClose();
        setEmail('');
        setPassword('');
        setSuccessMsg('');
      } else {
        setError('Invalid credentials. Please check your email and password.');
      }
    } else {
      const success = onSignup(name, email, password, role);
      if (success) {
        setMode('login');
        setPassword('');
        setName('');
        setSuccessMsg('Signup successful! Please login.');
      } else {
        setError('Signup failed. Email may already be in use.');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900/95 border border-white/10 rounded-xl max-w-md w-full p-6 relative shadow-2xl">
        <button
          onClick={() => {
            onClose();
            setError('');
            setSuccessMsg('');
          }}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl mb-6 text-white">
          {mode === 'login' ? 'Login' : 'Sign Up'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm mb-1 text-white/80">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-1 text-white/80">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-white/80">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
              required
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-sm mb-1 text-white/80">I am a:</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white"
              >
                <option value="customer">Customer</option>
                <option value="designer">Designer</option>
                <option value="admin">Admin / Manufacturer</option>
              </select>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2 rounded text-sm">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-3 py-2 rounded text-sm">
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#D4FF00] text-black py-2 rounded-lg hover:bg-white transition-colors"
          >
            {mode === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-4 text-center text-sm">
          <button
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setError('');
              setSuccessMsg('');
            }}
            className="text-blue-600 hover:underline"
          >
            {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Login'}
          </button>
        </div>

      </div>
    </div>
  );
}
