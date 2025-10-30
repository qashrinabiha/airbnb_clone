import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { 
  checkEmailExists, 
  signInWithGoogle, 
  signInWithEmail, 
  createAccount 
} from '../firebase/auth';

type Step = 'initial' | 'welcomeBack' | 'password' | 'signup' | 'success';

const AirbnbAuth: React.FC = () => {
  console.log('🟢 AirbnbAuth component loaded!');  
  const [step, setStep] = useState<Step>('initial');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);

  const handleClose = (): void => {
    setStep('initial');
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleEmailContinue = async (): Promise<void> => {
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const userExists = await checkEmailExists(email);
      
      if (userExists) {
        setStep('welcomeBack');
      } else {
        setStep('signup');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async (): Promise<void> => {
    console.log('Google sign-in clicked!');
    setLoading(true);
    setError('');

    try {
      console.log('Calling signInWithGoogle...');
      const result = await signInWithGoogle();
      console.log('Sign-in successful:', result);
      setUser(result);
      setStep('success');
    } catch (err) {
      console.error('Sign-in error:', err);
      setError('Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSignIn = async (): Promise<void> => {
    if (!password) {
      setError('Please enter your password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await signInWithEmail(email, password);
      setUser(result);
      setStep('success');
    } catch (err) {
      setError('Invalid password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (): Promise<void> => {
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await createAccount(email, password);
      setUser(result);
      setStep('success');
    } catch (err) {
      setError('Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const maskEmail = (email: string): string => {
    const [name, domain] = email.split('@');
    const maskedName = name.substring(0, 2) + '•••••';
    const [domainName, ext] = domain.split('.');
    const maskedDomain = domainName.substring(0, 2) + '•••••';
    return `${maskedName}@${maskedDomain}.${ext}`;
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold mb-2">Welcome!</h2>
          <p className="text-gray-600 mb-6">You're signed in as {user?.email}</p>
          <button
            onClick={handleClose}
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-medium hover:bg-pink-700 transition"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full">
        <div className="border-b p-6 flex items-center justify-between">
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold absolute left-1/2 -translate-x-1/2">
            {step === 'initial' ? 'Log in or sign up' : 
             step === 'welcomeBack' ? `Welcome back, ${email.split('@')[0]}` :
             step === 'password' ? 'Enter password' : 'Finish signing up'}
          </h2>
          <div className="w-9" />
        </div>

        <div className="p-6">
          {step === 'initial' && (
            <>
              <h3 className="text-2xl font-semibold mb-6">Welcome to Airbnb</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                  />
                </div>

                {error && (
                  <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleEmailContinue}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-pink-600 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Checking...' : 'Continue'}
                </button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">or</span>
                  </div>
                </div>

                <button
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full border-2 border-gray-300 py-3 rounded-lg font-medium hover:border-gray-400 transition flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>
              </div>
            </>
          )}

          {step === 'welcomeBack' && (
            <>
              <div className="flex flex-col items-center mb-6">
                <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                  <span className="text-white text-3xl font-semibold">
                    {email.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{maskEmail(email)}</span>
                </div>
              </div>

              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full border-2 border-gray-300 py-3 rounded-lg font-medium hover:border-gray-400 transition flex items-center justify-center gap-3 mb-4 disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {loading ? 'Signing in...' : 'Continue with Google'}
              </button>

              {error && (
                <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <div className="text-center">
                <button
                  onClick={() => setStep('password')}
                  className="text-sm font-medium text-gray-700 hover:underline"
                >
                  Not you? <span className="underline">Use another account</span>
                </button>
              </div>
            </>
          )}

          {step === 'password' && (
            <>
              <div className="mb-6">
                <p className="text-gray-600 mb-4">Enter your password for {email}</p>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <button
                onClick={handlePasswordSignIn}
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-600 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-pink-600 transition disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>

              <button
                onClick={() => setStep('initial')}
                className="w-full mt-4 text-sm text-gray-600 hover:underline"
              >
                Back to login options
              </button>
            </>
          )}

          {step === 'signup' && (
            <>
              <div className="mb-6">
                <p className="text-gray-600 mb-4">Create a password for {email}</p>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password (min 6 characters)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <button
                onClick={handleSignUp}
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-600 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-pink-600 transition disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Sign up'}
              </button>

              <p className="text-xs text-gray-600 mt-4">
                By signing up, you agree to Airbnb's Terms of Service and Privacy Policy.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AirbnbAuth;