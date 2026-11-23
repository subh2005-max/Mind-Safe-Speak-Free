import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  AlertTriangle,
  ShieldCheck,
  Heart,
  Copy,
  Check,
  ArrowLeft,
  LifeBuoy,
  Hospital
} from 'lucide-react';
import { HELPLINES_INDIA } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';
import { useApp } from '../context/AppContext';

export default function EmergencyPage() {
  const { showToast } = useApp();
  const [copiedIndex, setCopiedIndex] = React.useState(null);

  const copyTemplate = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    showToast('Message copied to clipboard.', 'success');
    setTimeout(() => setCopiedIndex(null), 3000);
  };

  const templates = [
    {
      title: 'To a close friend or roommate:',
      text: "Hey, I'm feeling really overwhelmed and unsafe with my thoughts right now. Could you please stay on the phone with me or come over for a little bit?"
    },
    {
      title: 'To a family member or mentor:',
      text: "Hi, I'm having a hard time tonight and feeling really low. I could really use some gentle support. Are you free to talk?"
    },
    {
      title: 'To campus counseling / warden / resident advisor:',
      text: "Hello, I am a student living in hostel/campus and I am in severe emotional distress right now. Please let me know how I can speak to a counselor urgently."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Return back button */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Sanctuary</span>
        </Link>
      </div>

      {/* Immediate Danger Alert Hero */}
      <div className="p-6 sm:p-8 rounded-4xl bg-rose-600 text-white shadow-xl space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
              Immediate Safety Priority
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Emergency & Crisis Support
            </h1>
            <p className="text-rose-100 text-xs sm:text-sm max-w-lg leading-relaxed">
              If you or someone around you is in immediate physical danger, medical crisis, or actively self-harming, please connect with emergency dispatchers or visit the nearest emergency casualty room immediately.
            </p>
          </div>

          <a
            href="tel:112"
            className="flex-shrink-0 inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-2xl bg-white text-rose-700 hover:bg-rose-50 font-black text-base shadow-lg transition transform hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5 fill-current" />
            <span>Call 112 (All India Emergency)</span>
          </a>
        </div>
      </div>

      {/* Disclaimer Box */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-950 dark:text-amber-200 flex items-start space-x-3 transition-colors duration-300">
        <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="block font-bold mb-0.5">Mind Safe Speak Free Is Not An Emergency Service:</strong>
          This application is an anonymous student-focused peer support prototype. We do <strong>not have medical staff on call, cannot track geographical locations, and cannot dispatch ambulances</strong>. Please use the verified crisis numbers below.
        </div>
      </div>

      {/* Reassuring Calm Mascot Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder shadow-soft flex items-center space-x-4 transition-colors duration-300">
        <MellowMascot state="crisis" size="md" animated={false} />
        <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          <strong className="text-stone-900 dark:text-white font-bold block mb-0.5">Please take one slow breath right now.</strong>
          Pain can convince us that it will last forever, but intense emotions are temporary waves. Reaching out for professional or loved-one help is an act of deep courage.
        </div>
      </div>

      {/* Verified Indian Crisis Helplines */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-stone-900 dark:text-white flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>Verified Mental Health Helplines in India (Free & Confidential)</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {HELPLINES_INDIA.map((helpline, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder hover:border-rose-300 dark:hover:border-rose-500/40 shadow-soft transition flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-stone-900 dark:text-white text-base">{helpline.name}</h3>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800/40">
                    24/7 Verified
                  </span>
                </div>
                <p className="text-xs text-rose-700 dark:text-rose-400 font-mono font-semibold mb-2">{helpline.hours}</p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {helpline.description}
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${helpline.number.replace(/\s+/g, '')}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-stone-900 dark:bg-rose-600 hover:bg-rose-600 text-white font-bold text-xs flex items-center justify-center space-x-2 transition shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {helpline.number}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Copyable Message Templates for Trusted Friends/Mentors */}
      <div className="p-6 sm:p-7 rounded-3xl bg-lavender-50/70 dark:bg-night-card border border-lavender-200/80 dark:border-night-cardBorder space-y-4 transition-colors duration-300">
        <div className="flex items-center space-x-2">
          <Heart className="w-5 h-5 text-lavender-700 dark:text-purple-400" />
          <h2 className="text-lg font-bold text-stone-900 dark:text-white">
            Reach Out to Someone You Know
          </h2>
        </div>
        <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
          When your voice shakes or you don't know what to say, feel free to copy and send one of these simple text messages:
        </p>

        <div className="space-y-3">
          {templates.map((tpl, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-white dark:bg-night-800 border border-lavender-200 dark:border-night-cardBorder text-xs text-stone-800 dark:text-stone-200 space-y-2"
            >
              <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 font-semibold text-[11px]">
                <span>{tpl.title}</span>
                <button
                  onClick={() => copyTemplate(tpl.text, i)}
                  className="inline-flex items-center space-x-1 text-lavender-700 dark:text-purple-300 hover:underline font-bold"
                >
                  {copiedIndex === i ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
              <p className="italic text-stone-700 dark:text-stone-300 bg-stone-50 dark:bg-night-900 p-2.5 rounded-xl border border-stone-100 dark:border-night-cardBorder select-all">
                "{tpl.text}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Return button */}
      <div className="text-center pt-4">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-stone-200 dark:bg-night-800 hover:bg-stone-300 dark:hover:bg-night-700 text-stone-800 dark:text-stone-200 font-bold text-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Mind Safe Sanctuary</span>
        </Link>
      </div>

    </div>
  );
}
