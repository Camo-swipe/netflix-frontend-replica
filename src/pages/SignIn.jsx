import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signInUser } from '../services/auth';

function SignIn() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const data = await signInUser({ email, password });

      login({
        fullName: data.user?.fullName,
        email: data.user?.email || email,
        token: data.token
      });

      navigate('/');
    } catch (err) {
      setError(err.message || 'Unable to sign in right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative h-full">
        <div className="absolute inset-0 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/7c6d5e4b-hero.jpg')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />

        <header className="relative z-10 mx-auto flex h-16 max-w-6xl items-center px-4 md:px-8">
          <Link to="/" className="text-3xl font-extrabold tracking-tight text-netflix-red">
            NETFLIX
          </Link>
        </header>

        <main className="relative z-10 flex items-center justify-center px-4 pb-16 pt-6 md:pb-24 md:pt-10">
          <div className="w-full max-w-md rounded-md bg-black/75 px-6 py-8 shadow-2xl sm:px-10 sm:py-10">
            <h1 className="mb-6 text-2xl font-semibold sm:text-3xl">
              Sign In
            </h1>
            {error && (
              <div className="mb-4 rounded bg-red-700/80 px-4 py-2 text-sm text-red-50">
                {error}
              </div>
            )}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-200"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded bg-zinc-800/80 px-3 py-3 text-sm text-white outline-none ring-1 ring-transparent transition focus:bg-zinc-800 focus:ring-2 focus:ring-netflix-red"
                  placeholder="Email"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-200"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded bg-zinc-800/80 px-3 py-3 text-sm text-white outline-none ring-1 ring-transparent transition focus:bg-zinc-800 focus:ring-2 focus:ring-netflix-red"
                  placeholder="Password"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full rounded bg-netflix-red py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-800/80"
              >
                {submitting ? 'Signing in…' : 'Sign In'}
              </button>

              <div className="mt-6 text-sm text-gray-300">
                New to Netflix?{' '}
                <Link
                  to="/signup"
                  className="font-semibold text-white hover:underline"
                >
                  Sign up now.
                </Link>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SignIn;

