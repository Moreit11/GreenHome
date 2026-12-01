import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/button';
import { useAuth } from '../context/useAuth';

// If the email link is expired or already used, Supabase sends the user here with
// "#error=...&error_description=..." on the end of the URL. This reads that message.
function linkErrorFromUrl() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  return params.get('error_description');
}

export default function ResetPassword() {
  // When the user opens the email link, supabase-js reads the token from the URL
  // and logs them in with a short "recovery" session. So "user" is set here.
  const { user, loading, updatePassword } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [linkError] = useState(linkErrorFromUrl);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setSubmitting(true);
    const { error: updateError } = await updatePassword(password);
    setSubmitting(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    // Password saved and the user is logged in, so send them into the app
    navigate('/dashboard', { replace: true });
  };

  const inputClass =
    'w-full px-4 py-3 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-[#1E6B35] focus:ring-1 focus:ring-[#1E6B35] transition-all bg-gray-50/50';

  // Decide what goes inside the white card
  let content;
  if (loading) {
    content = <p className="text-center text-xs text-gray-500">Checking your reset link…</p>;
  } else if (!user) {
    // No session: link expired, already used, or the page was opened directly
    content = (
      <div className="space-y-4 text-center">
        <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-2xl">
          {linkError || 'This reset link is invalid or has expired.'}
        </div>
        <Link to="/forgot-password" className="text-xs font-bold text-[#1E6B35] hover:underline">
          Send me a new link
        </Link>
      </div>
    );
  } else {
    content = (
      <>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-2xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-gray-700 mb-1">
              New password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass + ' pr-10'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400 hover:text-gray-600"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirm" className="block text-xs font-semibold text-gray-700 mb-1">
              Confirm new password
            </label>
            <input
              id="confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
            />
          </div>

          <div className="pt-2">
            <PrimaryButton type="submit">
              {submitting ? 'Saving..' : 'Save new password'}
            </PrimaryButton>
          </div>
        </form>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center items-center gap-2">
          <span className="text-3xl">🌱</span>
          <h1 className="text-2xl font-black text-[#1E6B35]">GreenHome</h1>
        </div>
        <h2 className="mt-4 text-center text-xl font-bold text-gray-900">
          Choose a new password
        </h2>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-6 px-6 shadow-sm border border-gray-100 rounded-3xl space-y-5">
          {content}
        </div>
      </div>
    </div>
  );
}
