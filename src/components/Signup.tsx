import { useState } from 'react';
import { signInWithGoogle } from '../firebase/auth';

// Props interface - receives control from parent
interface SignupProps {
  isOpen: boolean;
  onClose: () => void;
}

const Signup = ({ isOpen, onClose }: SignupProps) => {
  const [step, setStep] = useState<'login' | 'confirm'>('login');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+60');
  const [verificationCode, setVerificationCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Don't render anything if modal is closed
  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError('');
      const user = await signInWithGoogle();
      console.log('Successfully signed in:', user);
      // Close modal after successful sign-in
      handleCloseModal();
      // You can add additional logic here (e.g., redirect, update user state, etc.)
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      setError(error.message || 'Failed to sign in with Google');
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = () => {
    if (phoneNumber.trim()) {
      setStep('confirm');
    }
  };

  const handleBack = () => {
    setStep('login');
    setVerificationCode('');
  };

  const handleCloseModal = () => {
    setStep('login');
    setPhoneNumber('');
    setVerificationCode('');
    setError('');
    onClose();
  };

  const handleVerificationCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 6) {
      setVerificationCode(value);
    }
  };

  return (
    <>
      {/* Dark overlay background */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={handleCloseModal}
      />

      {/* Modal container */}
      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
        <div 
          className="bg-white rounded-3xl w-full max-w-md mx-4 pointer-events-auto max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative border-b border-gray-200 p-6">
            {/* Back/Close button */}
            <button 
              onClick={step === 'confirm' ? handleBack : handleCloseModal}
              className="absolute left-6 top-6 hover:bg-gray-100 rounded-full p-2 transition"
            >
              {step === 'confirm' ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
            {/* Title */}
            <h2 className="text-center font-semibold text-lg">
              {step === 'login' ? 'Log in or sign up' : 'Confirm your number'}
            </h2>
          </div>

          {/* Content - Login Step */}
          {step === 'login' && (
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-6">Welcome to Airbnb</h3>

              {/* Error message */}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Country code dropdown */}
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Country code
                </label>
                <select 
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black"
                >
                  <option value="+60">Malaysia (+60)</option>
                  <option value="+65">Singapore (+65)</option>
                  <option value="+1">United States (+1)</option>
                </select>
              </div>

              {/* Phone number input */}
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Phone number
                </label>
                <input 
                  type="tel"
                  placeholder="Phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black"
                />
              </div>

              {/* Privacy text */}
              <p className="text-xs text-gray-600 mb-4">
                We'll call or text you to confirm your number. Standard message and data rates apply.{' '}
                <a href="#" className="font-semibold underline">Privacy Policy</a>
              </p>

              {/* Continue button */}
              <button 
                onClick={handleContinue}
                className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-lg mb-4 transition"
              >
                Continue
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 border-t border-gray-300"></div>
                <span className="text-xs text-gray-600">or</span>
                <div className="flex-1 border-t border-gray-300"></div>
              </div>

              {/* Social login buttons */}
              <div className="space-y-3">
                {/* Google */}
                <button 
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span className="font-medium">Continue with Google</span>
                    </>
                  )}
                </button>

                {/* Apple */}
                <button className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  <span className="font-medium">Continue with Apple</span>
                </button>

                {/* Email */}
                <button className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">Continue with email</span>
                </button>

                {/* Facebook */}
                <button className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-medium">Continue with Facebook</span>
                </button>
              </div>
            </div>
          )}

          {/* Content - Confirmation Step */}
          {step === 'confirm' && (
            <div className="p-6">
              <p className="text-base mb-6">
                Enter the code we sent over SMS to {countryCode} {phoneNumber}:
              </p>

              {/* Verification code input */}
              <div className="mb-6">
                <input 
                  type="text"
                  placeholder="- - - - - -"
                  value={verificationCode}
                  onChange={handleVerificationCodeChange}
                  className="w-full border-2 border-black rounded-xl px-6 py-4 text-2xl text-center tracking-[0.5em] focus:outline-none focus:border-black"
                  maxLength={6}
                />
              </div>

              <div className="flex items-center justify-between mt-8">
                <button className="text-sm font-medium underline">
                  Choose a different option
                </button>
                <button 
                  disabled={verificationCode.length !== 6}
                  className={`px-8 py-3 rounded-lg font-semibold transition ${
                    verificationCode.length === 6
                      ? 'bg-pink-600 hover:bg-pink-700 text-white'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Signup;