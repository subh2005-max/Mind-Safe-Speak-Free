import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Shield,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  Lock,
  Sparkles,
  AlertCircle,
  Search,
  Heart,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANIONS, generateAnonymousAlias } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';
import CompanionAvatar from '../components/mascot/CompanionAvatar';
import CuteLandingIntro from '../components/landing/CuteLandingIntro';
import StarrySky from '../components/common/StarrySky';
import DaylightLandscape from '../components/common/DaylightLandscape';
import ThemeToggle from '../components/common/ThemeToggle';
import { apiClient, setAuthToken } from '../services/api';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding, user, theme } = useApp();
  const isDark = theme === 'dark';

  // Step 0: Animated Landing scene, Step 1: Email entry, Step 2: Verification, Step 3: Mascot selection, Step 4: Alias, Step 5: Ready
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [codeError, setCodeError] = useState('');
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [isResendingCode, setIsResendingCode] = useState(false);
  const [resendNotice, setResendNotice] = useState('');
  const [verificationPreviewUrl, setVerificationPreviewUrl] = useState(null);
  const [devCodeHint, setDevCodeHint] = useState(null);
  const [verificationConfirmed, setVerificationConfirmed] = useState(null);
  const [resendCooldown, setResendCooldown] = useState(30);
  const [isResendActive, setIsResendActive] = useState(false);
  const [selectedCompanion, setSelectedCompanion] = useState('otter');
  const [companionSearch, setCompanionSearch] = useState('');
  const [companionFilter, setCompanionFilter] = useState('all');
  const [alias, setAlias] = useState(() => user.alias || generateAnonymousAlias());
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Resend cooldown timer for Step 2
  useEffect(() => {
    let timer;
    if (step === 2 && isResendActive && resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    } else if (resendCooldown === 0) {
      setIsResendActive(false);
    }
    return () => clearInterval(timer);
  }, [step, isResendActive, resendCooldown]);

  // Step 1 Validation & Send Verification Code (supports all valid email providers)
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setEmailError('Please enter your email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    setIsSendingCode(true);

    try {
      const response = await apiClient.sendVerification(cleanEmail);
      setEmail(cleanEmail);
      setVerificationCode(['', '', '', '', '', '']);
      setCodeError('');
      setResendNotice('');
      setVerificationConfirmed(null);
      setVerificationPreviewUrl(response?.data?.preview_url || null);
      setDevCodeHint(response?.data?.dev_code || null);
      setIsResendActive(true);
      setResendCooldown(30);
      setStep(2);
    } catch (error) {
      setEmailError(error.message || 'Could not send a verification code.');
    } finally {
      setIsSendingCode(false);
    }
  };

  // Step 2 Code Input handling
  const handleCodeChange = (index, value) => {
    const digitsOnly = value.replace(/\D/g, '');

    if (digitsOnly.length > 1) {
      const pasted = digitsOnly.slice(0, 6).split('');
      const newCode = ['', '', '', '', '', ''];
      pasted.forEach((char, idx) => {
        newCode[idx] = char;
      });
      setVerificationCode(newCode);
      const focusIdx = Math.min(pasted.length, 5);
      const nextInput = document.getElementById(`code-input-${focusIdx}`);
      if (nextInput) nextInput.focus();
      return;
    }

    const newCode = [...verificationCode];
    newCode[index] = digitsOnly;
    setVerificationCode(newCode);

    if (digitsOnly && index < 5) {
      const nextInput = document.getElementById(`code-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleCodeKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      const prevInput = document.getElementById(`code-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    const fullCode = verificationCode.join('');

    if (!/^\d{6}$/.test(fullCode)) {
      setCodeError('Please enter the 6-digit verification code.');
      return;
    }

    setCodeError('');
    setResendNotice('');
    setIsVerifyingCode(true);

    try {
      const response = await apiClient.verifyVerification(email.trim(), fullCode);
      if (response?.data?.access_token) {
        setAuthToken(response.data.access_token);
      }
      setVerificationConfirmed({
        email: response?.data?.email || email.trim(),
        confirmationEmailSent: Boolean(response?.data?.confirmation_email_sent),
        confirmationPreviewUrl: response?.data?.confirmation_preview_url || null
      });
    } catch (error) {
      setCodeError(error.message || 'Invalid or expired code. Please try again.');
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const handleResendCode = async () => {
    if (resendCooldown > 0 || isResendingCode) return;
    setIsResendingCode(true);
    setCodeError('');
    setResendNotice('');

    try {
      const response = await apiClient.sendVerification(email.trim());
      setVerificationPreviewUrl(response?.data?.preview_url || null);
      setDevCodeHint(response?.data?.dev_code || null);
      setIsResendActive(true);
      setResendCooldown(30);
      setResendNotice(`A fresh 6-digit code was sent to ${email.trim()}.`);
    } catch (error) {
      setCodeError(error.message || 'Could not resend verification code.');
    } finally {
      setIsResendingCode(false);
    }
  };

  // Step 4 Alias Regeneration
  const handleRegenerateAlias = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      setAlias(generateAnonymousAlias());
      setIsRegenerating(false);
    }, 250);
  };

  // Step 5 Finish and Enter Sanctuary
  const handleFinishOnboarding = () => {
    completeOnboarding({
      email,
      alias,
      companion: selectedCompanion
    });
    navigate('/');
  };

  // Filtered Companions
  const filteredCompanions = COMPANIONS.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(companionSearch.toLowerCase()) ||
      c.species.toLowerCase().includes(companionSearch.toLowerCase()) ||
      c.tagline.toLowerCase().includes(companionSearch.toLowerCase()) ||
      c.traits.some((t) => t.toLowerCase().includes(companionSearch.toLowerCase()));

    if (companionFilter === 'gentle') {
      return matchesSearch && ['bunny', 'deer', 'whale'].includes(c.id);
    }
    if (companionFilter === 'grounding') {
      return matchesSearch && ['elephant', 'bear', 'capybara'].includes(c.id);
    }
    if (companionFilter === 'playful') {
      return matchesSearch && ['otter', 'fox', 'penguin'].includes(c.id);
    }
    if (companionFilter === 'cozy') {
      return matchesSearch && ['cat', 'panda', 'hedgehog'].includes(c.id);
    }
    return matchesSearch;
  });

  const selectedCompanionObj =
    COMPANIONS.find((c) => c.id === selectedCompanion) || COMPANIONS[0];

  // STEP 0: CUTE ANIMATED HUGGING LANDING EXPERIENCE
  if (step === 0) {
    return (
      <CuteLandingIntro
        onEnter={() => setStep(1)}
        onSkip={() => setStep(1)}
      />
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col justify-center items-center p-4 sm:p-6 transition-colors duration-500 relative overflow-hidden select-none ${isDark ? 'bg-[#0B1120] text-white' : 'bg-[#E0F2FE] text-stone-900'
        }`}
    >
      {/* Background: Dynamic Starry Sky or Illustrated Daylight Landscape */}
      {isDark ? (
        <StarrySky showMoon={true} showClouds={true} density="high" nebula={true} />
      ) : (
        <DaylightLandscape />
      )}

      {/* Top Floating Bar */}
      <div className="relative z-20 w-full max-w-5xl flex items-center justify-between mb-4 px-2">
        <button
          onClick={() => setStep(0)}
          className={`inline-flex items-center space-x-1.5 text-xs px-3 py-1.5 rounded-full border transition ${isDark
            ? 'text-amber-200/80 hover:text-white bg-white/5 hover:bg-white/10 border-white/10'
            : 'text-emerald-900 hover:text-emerald-950 bg-white/85 hover:bg-white border-emerald-200/80 shadow-xs'
            }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-amber-300' : 'text-emerald-600'}`} />
          <span>Opening Scene</span>
        </button>

        <div className="flex items-center space-x-2">
          <ThemeToggle
            variant="pill"
            className={
              isDark
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-white/85 border-emerald-200/80 text-emerald-900 shadow-xs'
            }
          />
        </div>
      </div>

      {/* Main Container: Adapts width based on Step */}
      <div
        className={`relative z-10 w-full transition-all duration-300 ${step === 3 ? 'max-w-4xl' : 'max-w-md'
          } mx-auto my-auto`}
      >
        {/* STEP 1: WELCOME / EMAIL REGISTRATION */}
        {step === 1 && (
          <div
            className={`backdrop-blur-xl p-6 sm:p-8 rounded-4xl border shadow-2xl text-center animate-fadeIn transition-colors ${isDark
              ? 'bg-[#121B33]/90 border-white/15 text-white'
              : 'bg-white/95 border-emerald-100/90 text-stone-800'
              }`}
          >
            {/* Center Mascot with Soft Radial Glow */}
            <div className="relative mx-auto mb-4 w-28 h-28 flex items-center justify-center">
              <div
                className={`absolute inset-0 rounded-full blur-xl animate-pulse ${isDark ? 'bg-amber-400/20' : 'bg-amber-300/35'
                  }`}
              />
              <MellowMascot state="happy" size="xl" animated={true} />
            </div>

            <div
              className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-2 ${isDark
                ? 'bg-amber-400/15 border border-amber-300/30 text-amber-200'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                }`}
            >
              <Sparkles
                className={`w-3 h-3 ${isDark ? 'text-amber-300' : 'text-emerald-600'}`}
              />
              <span>Step 1 of 4 • Student Verification</span>
            </div>

            <h1
              className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-1.5 ${isDark ? 'text-white' : 'text-stone-900'
                }`}
            >
              Mind Safe Speak Free
            </h1>
            <p
              className={`text-xs sm:text-sm font-medium tracking-wide mb-6 ${isDark ? 'text-amber-200/90' : 'text-emerald-800 font-semibold'
                }`}
            >
              Speak freely. Stay anonymous. Be heard.
            </p>

            <form onSubmit={handleEmailSubmit} className="space-y-4 text-left">
              <div>
                <label
                  className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-stone-300' : 'text-stone-700'
                    }`}
                >
                  Enter Your Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`absolute left-3.5 top-3.5 w-4 h-4 ${isDark ? 'text-stone-400' : 'text-stone-500'
                      }`}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com or student@college.edu"
                    className={`w-full pl-10 pr-4 py-3.5 border rounded-2xl text-sm transition focus:outline-none focus:ring-2 ${isDark
                      ? 'bg-white/10 border-white/20 text-white placeholder-stone-400 focus:ring-amber-400 focus:border-amber-400'
                      : 'bg-stone-50 border-stone-300 text-stone-900 placeholder-stone-400 focus:bg-white focus:ring-emerald-500 focus:border-emerald-500'
                      }`}
                  />
                </div>
                <p className={`text-[11px] mt-1.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                  All email providers supported (Gmail, Outlook, Yahoo, college .edu/.ac.in, and more).
                </p>
                {emailError && (
                  <p className="text-rose-500 text-xs mt-1.5 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{emailError}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSendingCode}
                className="w-full py-4 px-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 disabled:opacity-60 text-stone-950 font-bold rounded-2xl shadow-lg hover:shadow-amber-500/25 transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <span>{isSendingCode ? 'Sending Verification Code...' : 'Verify & Continue'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Privacy Reassurance Note */}
            <div
              className={`mt-6 pt-5 border-t flex items-start space-x-2.5 text-left text-xs leading-relaxed ${isDark ? 'border-white/10 text-stone-300' : 'border-stone-200 text-stone-600'
                }`}
            >
              <Lock
                className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isDark ? 'text-amber-300' : 'text-emerald-600'
                  }`}
              />
              <p>
                <strong className={isDark ? 'text-white' : 'text-stone-900'}>
                  Privacy Reassurance:
                </strong>{' '}
                Your real email is never shown to other members. You receive a private, anonymous
                identity before entering community rooms.
              </p>
            </div>
          </div>
        )}

        {/* STEP 2: EMAIL VERIFICATION & CONFIRMATION */}
        {step === 2 && (
          <div
            className={`backdrop-blur-xl p-6 sm:p-8 rounded-4xl border shadow-2xl animate-fadeIn transition-colors ${isDark
              ? 'bg-[#121B33]/90 border-white/15 text-white'
              : 'bg-white/95 border-emerald-100/90 text-stone-800'
              }`}
          >
            <button
              onClick={() => {
                setVerificationConfirmed(null);
                setStep(1);
              }}
              className={`inline-flex items-center space-x-1.5 text-xs mb-4 transition ${isDark ? 'text-stone-400 hover:text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {verificationConfirmed ? (
              <div className="text-center space-y-5 py-2">
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-100 text-emerald-700'
                    }`}
                >
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <h2
                    className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-stone-900'
                      }`}
                  >
                    Email Verified!
                  </h2>
                  <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                    {verificationConfirmed.confirmationEmailSent
                      ? 'A confirmation email has been sent to'
                      : 'Your email address is verified:'}{' '}
                    <br />
                    <span className={`font-semibold ${isDark ? 'text-amber-300' : 'text-emerald-700'}`}>
                      {verificationConfirmed.email}
                    </span>
                  </p>
                </div>

                {verificationConfirmed.confirmationPreviewUrl && (
                  <div
                    className={`p-3 rounded-2xl border text-xs ${isDark
                      ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-200'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      }`}
                  >
                    <p className="mb-1">Preview the confirmation email in the local test inbox:</p>
                    <a
                      href={verificationConfirmed.confirmationPreviewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline underline-offset-2"
                    >
                      Open Confirmation Email Preview ↗
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="w-full py-4 px-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-stone-950 font-bold rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 text-sm"
                >
                  <span>Continue & Choose Companion</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div
                    className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 ${isDark ? 'bg-amber-400/20 text-amber-300' : 'bg-emerald-100 text-emerald-800'
                      }`}
                  >
                    <Mail className="w-7 h-7" />
                  </div>
                  <h2
                    className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-stone-900'
                      }`}
                  >
                    Verify Your Email
                  </h2>
                  <p className={`text-xs mt-1 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                    We sent a 6-digit verification code to <br />
                    <span
                      className={`font-semibold ${isDark ? 'text-amber-300' : 'text-emerald-700'}`}
                    >
                      {email}
                    </span>
                  </p>
                </div>

                {(verificationPreviewUrl || devCodeHint) && (
                  <div
                    className={`mb-5 p-3 rounded-2xl border text-xs text-center space-y-1 ${isDark
                      ? 'bg-amber-400/10 border-amber-300/25 text-amber-200'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                  >
                    {verificationPreviewUrl && (
                      <>
                        <p>Dev test inbox (configure SMTP in backend/.env for real inbox delivery):</p>
                        <a
                          href={verificationPreviewUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block font-semibold underline underline-offset-2"
                        >
                          Open Verification Email Preview ↗
                        </a>
                      </>
                    )}
                    {devCodeHint && (
                      <p className="font-mono font-bold">Dev Fallback Code: {devCodeHint}</p>
                    )}
                  </div>
                )}

                <form onSubmit={handleVerifySubmit} className="space-y-5">
                  <div className="flex justify-between gap-2 max-w-xs mx-auto">
                    {verificationCode.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`code-input-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={digit}
                        onChange={(e) => handleCodeChange(idx, e.target.value)}
                        onKeyDown={(e) => handleCodeKeyDown(idx, e)}
                        className={`w-11 h-12 text-center text-lg font-bold border rounded-xl focus:outline-none focus:ring-2 transition ${isDark
                          ? 'bg-white/10 border-white/20 text-white focus:ring-amber-400 focus:border-amber-400'
                          : 'bg-stone-50 border-stone-300 text-stone-900 focus:bg-white focus:ring-emerald-500 focus:border-emerald-500'
                          }`}
                      />
                    ))}
                  </div>

                  {codeError && (
                    <p className="text-rose-500 text-xs text-center flex items-center justify-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{codeError}</span>
                    </p>
                  )}

                  {resendNotice && (
                    <p className="text-emerald-500 text-xs text-center">{resendNotice}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isVerifyingCode}
                    className="w-full py-4 px-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 disabled:opacity-60 text-stone-950 font-bold rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 text-sm"
                  >
                    <span>{isVerifyingCode ? 'Verifying Code...' : 'Confirm & Verify Email'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Resend Cooldown */}
                <div
                  className={`mt-5 text-center text-xs ${isDark ? 'text-stone-400' : 'text-stone-600'
                    }`}
                >
                  {resendCooldown > 0 ? (
                    <p>
                      Resend verification code in{' '}
                      <span
                        className={`font-bold ${isDark ? 'text-amber-300' : 'text-emerald-700'}`}
                      >
                        {resendCooldown}s
                      </span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={isResendingCode}
                      className={`font-semibold underline underline-offset-4 disabled:opacity-60 ${isDark ? 'text-amber-400 hover:text-amber-300' : 'text-emerald-700 hover:text-emerald-800'
                        }`}
                    >
                      {isResendingCode ? 'Sending new code...' : 'Resend verification code'}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 3: EXPANDED 12-MASCOT CHARACTER SELECTION GALLERY */}
        {step === 3 && (
          <div
            className={`backdrop-blur-xl p-5 sm:p-8 rounded-4xl border shadow-2xl animate-fadeIn space-y-6 transition-colors ${isDark
              ? 'bg-[#121B33]/90 border-white/15 text-white'
              : 'bg-white/95 border-emerald-100/90 text-stone-800'
              }`}
          >
            {/* Header with Back Button */}
            <div
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b ${isDark ? 'border-white/10' : 'border-stone-200'
                }`}
            >
              <div>
                <button
                  onClick={() => setStep(2)}
                  className={`inline-flex items-center space-x-1.5 text-xs mb-1.5 transition ${isDark ? 'text-stone-400 hover:text-white' : 'text-stone-600 hover:text-stone-900'
                    }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Email</span>
                </button>
                <h2
                  className={`text-xl sm:text-2xl font-bold flex items-center space-x-2 ${isDark ? 'text-white' : 'text-stone-900'
                    }`}
                >
                  <span>Choose Your Animal Companion</span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-normal ${isDark ? 'bg-amber-400/20 text-amber-300' : 'bg-emerald-100 text-emerald-800'
                      }`}
                  >
                    12 Friends
                  </span>
                </h2>
                <p className={`text-xs ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                  Select the emotional guide that feels most comforting to your soul today. You can change this anytime.
                </p>
              </div>

              {/* Selected Companion Preview Pill */}
              <div
                className={`flex items-center space-x-3 px-4 py-2 rounded-2xl border self-start sm:self-auto ${isDark ? 'bg-white/10 border-white/15' : 'bg-stone-50 border-stone-200'
                  }`}
              >
                <CompanionAvatar companion={selectedCompanion} size="sm" state="happy" />
                <div className="text-left">
                  <span
                    className={`text-[10px] block uppercase font-bold tracking-wider ${isDark ? 'text-amber-300' : 'text-emerald-700'
                      }`}
                  >
                    Selected Companion
                  </span>
                  <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {selectedCompanionObj.name} the {selectedCompanionObj.species}
                  </span>
                </div>
              </div>
            </div>

            {/* Filter Pills & Quick Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All 12' },
                  { id: 'gentle', label: 'Gentle & Shy' },
                  { id: 'grounding', label: 'Calm & Grounded' },
                  { id: 'playful', label: 'Warm & Playful' },
                  { id: 'cozy', label: 'Quiet & Cozy' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setCompanionFilter(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${companionFilter === f.id
                      ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                      : isDark
                        ? 'bg-white/5 hover:bg-white/10 text-stone-300 border border-white/10'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
                      }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={companionSearch}
                  onChange={(e) => setCompanionSearch(e.target.value)}
                  placeholder="Find by name or trait..."
                  className={`w-full pl-8 pr-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 ${isDark
                    ? 'bg-white/5 border-white/10 text-white placeholder-stone-400 focus:ring-amber-400'
                    : 'bg-stone-50 border-stone-300 text-stone-900 placeholder-stone-400 focus:bg-white focus:ring-emerald-500'
                    }`}
                />
              </div>
            </div>

            {/* Mascot Grid: Responsive 1, 2, or 3 columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[50vh] overflow-y-auto pr-1">
              {filteredCompanions.map((companion) => {
                const isSelected = selectedCompanion === companion.id;
                return (
                  <div
                    key={companion.id}
                    onClick={() => setSelectedCompanion(companion.id)}
                    className={`p-3.5 rounded-3xl border-2 cursor-pointer transition-all flex items-start space-x-3.5 group relative ${isSelected
                      ? isDark
                        ? 'bg-white/15 border-amber-400 shadow-md ring-2 ring-amber-400/40'
                        : 'bg-amber-50/80 border-amber-500 shadow-md ring-2 ring-amber-400/30'
                      : isDark
                        ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                        : 'bg-stone-50 border-stone-200 hover:bg-stone-100 hover:border-stone-300'
                      }`}
                  >
                    {/* Companion Avatar */}
                    <div
                      className={`w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-2xl p-1 shadow-inner group-hover:scale-105 transition-transform ${isDark ? 'bg-white/10' : 'bg-white'
                        }`}
                    >
                      <CompanionAvatar companion={companion.id} size="md" state={isSelected ? 'happy' : 'calm'} />
                    </div>

                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-bold text-sm ${isDark ? 'text-white' : 'text-stone-900'
                            }`}
                        >
                          {companion.name} the {companion.species}
                        </span>
                        {isSelected && (
                          <CheckCircle2
                            className={`w-4 h-4 flex-shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-600'
                              }`}
                          />
                        )}
                      </div>

                      <p
                        className={`text-[11px] font-medium leading-snug mt-0.5 line-clamp-2 ${isDark ? 'text-amber-200/90' : 'text-emerald-800'
                          }`}
                      >
                        {companion.tagline}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-2">
                        {companion.traits.map((t, i) => (
                          <span
                            key={i}
                            className={`text-[9px] px-1.5 py-0.5 rounded-md font-medium ${isDark
                              ? 'bg-white/10 text-stone-300'
                              : 'bg-stone-200/70 text-stone-700'
                              }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Continue Action */}
            <div
              className={`pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t ${isDark ? 'border-white/10' : 'border-stone-200'
                }`}
            >
              <span className={`text-xs ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Selected:{' '}
                <strong className={isDark ? 'text-amber-300' : 'text-emerald-800'}>
                  {selectedCompanionObj.name} the {selectedCompanionObj.species}
                </strong>
              </span>

              <button
                onClick={() => setStep(4)}
                className="w-full sm:w-auto py-3 px-8 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-stone-950 font-bold rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 text-sm"
              >
                <span>Continue to Anonymous Identity</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: ANONYMOUS IDENTITY */}
        {step === 4 && (
          <div
            className={`backdrop-blur-xl p-6 sm:p-8 rounded-4xl border shadow-2xl text-center animate-fadeIn transition-colors ${isDark
              ? 'bg-[#121B33]/90 border-white/15 text-white'
              : 'bg-white/95 border-emerald-100/90 text-stone-800'
              }`}
          >
            <button
              onClick={() => setStep(3)}
              className={`inline-flex items-center space-x-1.5 text-xs mb-4 float-left transition ${isDark ? 'text-stone-400 hover:text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <div className="clear-both" />

            <div className="mb-4">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-amber-300' : 'text-emerald-700'
                  }`}
              >
                Peer Shield Activated
              </span>
              <h2
                className={`text-xl sm:text-2xl font-bold mt-1 ${isDark ? 'text-white' : 'text-stone-900'
                  }`}
              >
                Your Anonymous Alias
              </h2>
              <p
                className={`text-xs mt-1 max-w-xs mx-auto ${isDark ? 'text-stone-300' : 'text-stone-600'
                  }`}
              >
                Other members will only ever see this generated handle. Your email remains completely hidden.
              </p>
            </div>

            {/* Generated Alias Box */}
            <div
              className={`my-6 p-5 rounded-3xl border relative shadow-inner ${isDark
                ? 'bg-gradient-to-b from-white/15 to-white/5 border-white/20'
                : 'bg-gradient-to-b from-amber-50 to-amber-100/40 border-amber-200'
                }`}
            >
              <div className="flex items-center justify-center space-x-3 mb-2">
                <CompanionAvatar companion={selectedCompanion} size="sm" />
                <span
                  className={`font-display font-black text-2xl sm:text-3xl tracking-wide font-mono ${isDark ? 'text-amber-300' : 'text-amber-900'
                    }`}
                >
                  {alias}
                </span>
              </div>
              <p className={`text-[11px] ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                Randomly generated from nature, calm streams & quiet stones.
              </p>

              <button
                type="button"
                onClick={handleRegenerateAlias}
                disabled={isRegenerating}
                className={`mt-3.5 inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${isDark
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 shadow-xs'
                  }`}
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isDark ? 'text-amber-300' : 'text-emerald-700'
                    } ${isRegenerating ? 'animate-spin' : ''}`}
                />
                <span>Roll Different Alias</span>
              </button>
            </div>

            <button
              onClick={() => setStep(5)}
              className="w-full py-4 px-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-stone-950 font-bold rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 text-sm"
            >
              <span>Confirm Identity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 5: WELCOME INTO THE PLATFORM */}
        {step === 5 && (
          <div
            className={`backdrop-blur-xl p-6 sm:p-8 rounded-4xl border shadow-2xl text-center animate-fadeIn transition-colors ${isDark
              ? 'bg-[#121B33]/90 border-white/15 text-white'
              : 'bg-white/95 border-emerald-100/90 text-stone-800'
              }`}
          >
            {/* Companion in Caring State */}
            <div className="relative mx-auto mb-4 w-28 h-28 flex items-center justify-center">
              <CompanionAvatar companion={selectedCompanion} size="xl" state="caring" animated={true} />
            </div>

            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
              Sanctuary Ready
            </span>

            <h2
              className={`text-2xl sm:text-3xl font-extrabold mb-2 ${isDark ? 'text-white' : 'text-stone-900'
                }`}
            >
              Welcome, {alias}!
            </h2>

            <p
              className={`text-xs sm:text-sm leading-relaxed max-w-sm mx-auto mb-6 ${isDark ? 'text-stone-300' : 'text-stone-600'
                }`}
            >
              You and{' '}
              <strong className={isDark ? 'text-amber-300' : 'text-emerald-800'}>
                {selectedCompanionObj.name} the {selectedCompanionObj.species}
              </strong>{' '}
              are now part of our compassionate student community. Take all the time you need.
            </p>

            <div
              className={`p-4 rounded-2xl border text-left text-xs space-y-2 mb-6 ${isDark ? 'bg-white/10 border-white/15' : 'bg-stone-50 border-stone-200'
                }`}
            >
              <div
                className={`flex items-center space-x-2 ${isDark ? 'text-amber-200' : 'text-stone-800 font-medium'
                  }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Anonymous identity active ({alias})</span>
              </div>
              <div
                className={`flex items-center space-x-2 ${isDark ? 'text-amber-200' : 'text-stone-800 font-medium'
                  }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Companion guide ready ({selectedCompanionObj.name})</span>
              </div>
              <div
                className={`flex items-center space-x-2 ${isDark ? 'text-amber-200' : 'text-stone-800 font-medium'
                  }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Zero clinical judgment • Always free</span>
              </div>
            </div>

            <button
              onClick={handleFinishOnboarding}
              className="w-full py-4 px-6 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-stone-950 font-black rounded-2xl shadow-xl hover:shadow-amber-500/30 transition transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-base"
            >
              <Sparkles className="w-5 h-5 text-amber-950" />
              <span>Enter Mind Safe Sanctuary</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
