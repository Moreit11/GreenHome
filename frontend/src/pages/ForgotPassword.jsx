import { useState } from 'react';
import { Link } from 'react-router-dom';
import PrimaryButton from '../components/button';
import { useAuth } from '../context/useAuth';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    setSubmitting(true);
    // Ask Supabase to email a reset link (it points to /reset-password, see AuthContext.jsx)
    const { error: resetError } = await resetPassword(email);
    setSubmitting(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Brand Header (same as Login) */}
        <div className="flex justify-center items-center gap-2">
          <span className="text-3xl">🌱</span>
          <h1 className="text-2xl font-black text-[#1E6B35]">GreenHome</h1>
        </div>
        <h2 className="mt-4 text-center text-xl font-bold text-gray-900">
          Forgot your password?
        </h2>
        <p className="mt-1 text-center text-xs text-gray-500">
          Enter your email and we will send you a link to choose a new one.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-6 px-6 shadow-sm border border-gray-100 rounded-3xl space-y-5">
          {sent ? (
            // Supabase does not tell us if the email exists (so nobody can check who has an account),
            // so the message is the same either way.
            <div className="bg-green-50 border border-green-200 text-[#1E6B35] text-xs p-3 rounded-2xl text-center">
              If an account exists for <strong>{email}</strong>, a reset link is on its way.
              Check your inbox (and spam folder).
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-2xl text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-[#1E6B35] focus:ring-1 focus:ring-[#1E6B35] transition-all bg-gray-50/50"
                  />
                </div>

                <div className="pt-2">
                  <PrimaryButton type="submit">
                    {submitting ? 'Sending..' : 'Send reset link'}
                  </PrimaryButton>
                </div>
              </form>
            </>
          )}

          <p className="text-center text-xs text-gray-500 pt-2">
            Remembered it?{' '}
            <Link to="/login" className="font-bold text-[#1E6B35] hover:underline">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
