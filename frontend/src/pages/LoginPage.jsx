import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { normalizeErrorMessage } from '../utils/formatters';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const destination = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(destination, { replace: true });
    }
  }, [isAuthenticated, navigate, destination]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim() || !password) {
      setErrorMessage('Please enter both your username and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(username, password);
      toast.success('Signed in successfully.');
      navigate(destination, { replace: true });
    } catch (err) {
      const msg =
        err.response?.status === 401
          ? 'Invalid username or password. Please verify your credentials and try again.'
          : normalizeErrorMessage(err, 'Unable to sign in. Please check your connection.');
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setUsername('briefready_demo');
    setPassword('BriefReady@123');
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-ivory-50 flex flex-col justify-between px-4 py-8 sm:px-6">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-charcoal-700 hover:text-charcoal-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-ivory-100 border border-ivory-300 rounded-2xl p-8 shadow-soft">
          <div className="mb-6">
            <Logo />
            <h1 className="mt-6 font-serif text-2xl font-semibold text-charcoal-900">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-charcoal-700">
              Log in to continue managing your project briefs.
            </p>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg bg-status-redBg border border-status-redBorder flex items-start gap-2.5 text-status-redText text-sm"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="username"
                className="block text-xs font-medium text-charcoal-800 mb-1.5"
              >
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                disabled={submitting}
                className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-50 border border-ivory-300 text-sm text-charcoal-900 placeholder:text-charcoal-700/45 focus:outline-none focus:border-taupe-500 focus:ring-2 focus:ring-taupe-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-medium text-charcoal-800 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  disabled={submitting}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-ivory-50 border border-ivory-300 text-sm text-charcoal-900 placeholder:text-charcoal-700/45 focus:outline-none focus:border-taupe-500 focus:ring-2 focus:ring-taupe-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-charcoal-700/70 hover:text-charcoal-900"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" loading={submitting} className="w-full mt-2">
              {submitting ? 'Signing in...' : 'Log In'}
            </Button>
          </form>

          {/* Demo Helper Box */}
          <div className="mt-6 pt-5 border-t border-ivory-300 flex items-center justify-between gap-2 text-xs text-charcoal-700">
            <div>
              <span className="font-medium text-charcoal-900">Demo Account:</span>{' '}
              <code className="bg-ivory-200 px-1.5 py-0.5 rounded text-charcoal-800">
                briefready_demo
              </code>
            </div>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="text-taupe-700 font-medium hover:underline"
            >
              Fill Demo
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-charcoal-700/70">
        BriefReady â€” No-Guess Mode Requirement Analysis
      </div>
    </div>
  );
}
