import React, { useState, useEffect } from 'react';
import {
  Wind,
  Compass,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Heart,
  Eye,
  Hand,
  Volume2,
  Flower,
  Smile,
  ShieldCheck,
  Check
} from 'lucide-react';
import { GROUNDING_STEPS } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';

export default function ActivitiesPage() {
  const [activeTab, setActiveTab] = useState('breathing'); // 'breathing' | 'grounding' | 'mindful'

  // ================= BREATHING EXERCISE STATE =================
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState('Inhale'); // 'Inhale' | 'Hold' | 'Exhale' | 'Hold Gently'
  const [phaseSeconds, setPhaseSeconds] = useState(4);
  const [totalCycles, setTotalCycles] = useState(0);

  useEffect(() => {
    let interval = null;
    if (isBreathingActive) {
      interval = setInterval(() => {
        setPhaseSeconds((prev) => {
          if (prev <= 1) {
            if (breathingPhase === 'Inhale') {
              setBreathingPhase('Hold');
              return 4;
            } else if (breathingPhase === 'Hold') {
              setBreathingPhase('Exhale');
              return 4;
            } else if (breathingPhase === 'Exhale') {
              setBreathingPhase('Hold Gently');
              return 2;
            } else {
              setBreathingPhase('Inhale');
              setTotalCycles((c) => c + 1);
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreathingActive, breathingPhase]);

  const handleStartBreathing = () => {
    setIsBreathingActive(true);
  };

  const handlePauseBreathing = () => {
    setIsBreathingActive(false);
  };

  const handleResetBreathing = () => {
    setIsBreathingActive(false);
    setBreathingPhase('Inhale');
    setPhaseSeconds(4);
    setTotalCycles(0);
  };

  // ================= GROUNDING 5-4-3-2-1 STATE =================
  const [currentGroundingStep, setCurrentGroundingStep] = useState(0);
  const [groundingAnswers, setGroundingAnswers] = useState({
    0: ['', '', '', '', ''],
    1: ['', '', '', ''],
    2: ['', '', ''],
    3: ['', ''],
    4: ['']
  });
  const [isGroundingComplete, setIsGroundingComplete] = useState(false);

  const handleGroundingAnswerChange = (stepIndex, itemIndex, value) => {
    setGroundingAnswers((prev) => {
      const updated = [...(prev[stepIndex] || [])];
      updated[itemIndex] = value;
      return { ...prev, [stepIndex]: updated };
    });
  };

  const nextGroundingStep = () => {
    if (currentGroundingStep < GROUNDING_STEPS.length - 1) {
      setCurrentGroundingStep((s) => s + 1);
    } else {
      setIsGroundingComplete(true);
    }
  };

  const prevGroundingStep = () => {
    if (currentGroundingStep > 0) {
      setCurrentGroundingStep((s) => s - 1);
      setIsGroundingComplete(false);
    }
  };

  // ================= MINDFUL GRATITUDE & STRETCH STATE =================
  const [gratitudes, setGratitudes] = useState(['', '', '']);
  const [gratitudeSaved, setGratitudeSaved] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Page Header */}
      <div className="p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-emerald-100/70 via-cream-100 to-sky-100/70 dark:from-night-800 dark:via-night-850 dark:to-teal-950/60 border border-emerald-200/60 dark:border-night-cardBorder shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-colors duration-300">
        <div className="flex items-center space-x-4">
          <MellowMascot state="breathing" size="lg" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 bg-emerald-200/70 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-300/40 dark:border-emerald-800/40">
                Somatic Sanctuary
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">Nervous System Reset</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
              Breathing & Calming Activities
            </h1>
            <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm max-w-lg mt-0.5 leading-relaxed">
              When thoughts spin too fast, returning to your breath and senses brings your nervous system back to safety.
            </p>
          </div>
        </div>

        {/* Activity Tab Buttons */}
        <div className="flex items-center space-x-2 bg-white/80 dark:bg-night-card p-1.5 rounded-2xl border border-stone-200/70 dark:border-night-cardBorder shadow-xs self-start md:self-auto">
          <button
            onClick={() => setActiveTab('breathing')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'breathing'
                ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-xs'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            Box Breathing
          </button>
          <button
            onClick={() => setActiveTab('grounding')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'grounding'
                ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-xs'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            5-4-3-2-1 Grounding
          </button>
          <button
            onClick={() => setActiveTab('mindful')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'mindful'
                ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-xs'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            Gratitude & Stretches
          </button>
        </div>
      </div>

      {/* ================= TAB 1: VISUAL BOX BREATHING ================= */}
      {activeTab === 'breathing' && (
        <div className="bg-white dark:bg-night-card rounded-4xl p-6 sm:p-10 border border-stone-200 dark:border-night-cardBorder shadow-soft-lg text-center space-y-8 animate-fadeIn transition-colors duration-300">
          
          <div className="max-w-md mx-auto space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/40">
              Vagus Nerve Reset
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-2">
              Box Breathing Exercise
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Follow the expanding circle. Inhale peace, hold gently, release all tension.
            </p>
          </div>

          {/* Animated Breathing Circle */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto flex items-center justify-center">
            
            {/* Outer Glow Halo */}
            <div
              className={`absolute inset-0 rounded-full transition-all duration-1000 blur-2xl ${
                breathingPhase === 'Inhale'
                  ? 'bg-emerald-200/60 dark:bg-emerald-500/25 scale-125 opacity-80'
                  : breathingPhase === 'Exhale'
                  ? 'bg-sky-200/40 dark:bg-sky-500/20 scale-75 opacity-30'
                  : 'bg-amber-200/50 dark:bg-amber-500/20 scale-110 opacity-60'
              }`}
            />

            {/* Expanding/Contracting Breathing Ring */}
            <div
              className={`w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-1000 shadow-soft-lg ${
                breathingPhase === 'Inhale'
                  ? 'scale-110 border-emerald-500 bg-gradient-to-br from-emerald-50 to-teal-100/70 dark:from-emerald-950/60 dark:to-teal-900/40'
                  : breathingPhase === 'Hold'
                  ? 'scale-110 border-amber-400 bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-950/60 dark:to-emerald-950/40'
                  : breathingPhase === 'Exhale'
                  ? 'scale-85 border-sky-400 bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-sky-950/60 dark:to-emerald-950/40'
                  : 'scale-90 border-teal-400 bg-emerald-50/50 dark:bg-night-800'
              }`}
            >
              <MellowMascot state="breathing" size="sm" className="mb-2" />
              <span className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
                {breathingPhase}
              </span>
              <span className="text-4xl sm:text-5xl font-mono font-black text-emerald-800 dark:text-emerald-300 mt-1">
                {phaseSeconds}s
              </span>
              <span className="text-[11px] text-stone-500 dark:text-stone-400 mt-2 font-medium">
                {totalCycles} {totalCycles === 1 ? 'cycle' : 'cycles'} completed
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-3">
            {!isBreathingActive ? (
              <button
                onClick={handleStartBreathing}
                className="flex items-center space-x-2 px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white dark:text-slate-950 font-bold text-sm shadow-md transition transform hover:-translate-y-0.5"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Begin Breathing</span>
              </button>
            ) : (
              <button
                onClick={handlePauseBreathing}
                className="flex items-center space-x-2 px-7 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition"
              >
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause</span>
              </button>
            )}

            <button
              onClick={handleResetBreathing}
              className="flex items-center space-x-1.5 px-4 py-3 rounded-2xl border border-stone-200 dark:border-night-cardBorder bg-stone-50 dark:bg-night-800 hover:bg-stone-100 dark:hover:bg-night-700 text-stone-600 dark:text-stone-300 font-semibold text-xs transition"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 dark:bg-night-800 border border-stone-200/80 dark:border-night-cardBorder max-w-lg mx-auto text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            <strong>Why this works:</strong> Box breathing sends a direct physical signal through your vagus nerve to lower heart rate and reduce cortisol. Four continuous cycles are often enough to stop acute exam panic.
          </div>
        </div>
      )}

      {/* ================= TAB 2: GUIDED 5-4-3-2-1 GROUNDING ================= */}
      {activeTab === 'grounding' && (
        <div className="bg-white dark:bg-night-card rounded-4xl p-6 sm:p-10 border border-stone-200 dark:border-night-cardBorder shadow-soft-lg space-y-6 animate-fadeIn transition-colors duration-300">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-stone-100 dark:border-night-cardBorder">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/60 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800/40">
                Sensory Anchoring
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-1">
                The 5-4-3-2-1 Grounding Technique
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Reconnect your mind to the physical room around you when overwhelmed by catastrophic thoughts.
              </p>
            </div>

            {/* Step Indicators */}
            <div className="flex items-center space-x-1.5">
              {GROUNDING_STEPS.map((s, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs transition ${
                    currentGroundingStep === i
                      ? 'bg-stone-900 dark:bg-amber-400 text-white dark:text-slate-950'
                      : i < currentGroundingStep
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                      : 'bg-stone-100 dark:bg-night-800 text-stone-400'
                  }`}
                >
                  {s.step}
                </div>
              ))}
            </div>
          </div>

          {!isGroundingComplete ? (
            <div className="p-6 rounded-3xl bg-sky-50/60 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/50 space-y-5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-black text-xl shadow-sm">
                  {GROUNDING_STEPS[currentGroundingStep].step}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                    {GROUNDING_STEPS[currentGroundingStep].title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                    {GROUNDING_STEPS[currentGroundingStep].prompt}
                  </p>
                </div>
              </div>

              {/* Input slots */}
              <div className="space-y-2.5">
                {Array.from({ length: GROUNDING_STEPS[currentGroundingStep].step }).map((_, itemIdx) => (
                  <div key={itemIdx} className="flex items-center space-x-2">
                    <span className="w-6 text-xs font-bold text-sky-700 dark:text-sky-300 text-center">
                      #{itemIdx + 1}
                    </span>
                    <input
                      type="text"
                      value={groundingAnswers[currentGroundingStep]?.[itemIdx] || ''}
                      onChange={(e) =>
                        handleGroundingAnswerChange(currentGroundingStep, itemIdx, e.target.value)
                      }
                      placeholder={`e.g. ${
                        GROUNDING_STEPS[currentGroundingStep].examples[itemIdx] ||
                        'What do you notice?'
                      }`}
                      className="flex-1 px-4 py-2 bg-white dark:bg-night-800 rounded-xl border border-sky-200 dark:border-night-cardBorder text-xs text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                ))}
              </div>

              {/* Step Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-sky-200/60 dark:border-night-cardBorder">
                <button
                  onClick={prevGroundingStep}
                  disabled={currentGroundingStep === 0}
                  className="flex items-center space-x-1 text-xs font-semibold px-4 py-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-night-700 disabled:opacity-30 disabled:pointer-events-none transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={nextGroundingStep}
                  className="flex items-center space-x-1 text-xs font-bold px-6 py-2.5 rounded-xl bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 shadow-sm transition"
                >
                  <span>
                    {currentGroundingStep === GROUNDING_STEPS.length - 1
                      ? 'Complete Grounding'
                      : 'Next Sense'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 text-center space-y-4 animate-fadeIn">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 dark:text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-stone-900 dark:text-white">
                You Are Anchored in the Present
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 max-w-md mx-auto leading-relaxed">
                Take a look around you. The world is steady, your feet are on the floor, and you just guided your nervous system back from the storm. Be proud of taking this moment.
              </p>
              <button
                onClick={() => {
                  setIsGroundingComplete(false);
                  setCurrentGroundingStep(0);
                }}
                className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white dark:text-slate-950 font-bold text-xs transition shadow-sm"
              >
                Restart Exercise
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: GRATITUDE & GENTLE STRETCHES ================= */}
      {activeTab === 'mindful' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          
          {/* Gratitude Reflection */}
          <div className="p-6 sm:p-7 rounded-4xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder shadow-soft flex flex-col justify-between space-y-4 transition-colors duration-300">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <Heart className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-full border border-rose-200/50 dark:border-rose-800/40">
                  Gratitude Anchor
                </span>
              </div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                Three Small Mercies Today
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                They don't need to be profound. A hot cup of chai, a warm shower, or a quiet song.
              </p>

              <div className="space-y-3 mt-4">
                {gratitudes.map((g, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="w-5 text-xs font-bold text-rose-400">#{idx + 1}</span>
                    <input
                      type="text"
                      value={g}
                      onChange={(e) => {
                        const updated = [...gratitudes];
                        updated[idx] = e.target.value;
                        setGratitudes(updated);
                        setGratitudeSaved(false);
                      }}
                      placeholder={
                        idx === 0
                          ? 'A comfort food or hot drink...'
                          : idx === 1
                          ? 'A quiet moment of relief...'
                          : 'Something your body did for you today...'
                      }
                      className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-night-cardBorder text-xs text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-stone-50/50 dark:bg-night-800"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              {gratitudeSaved ? (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Held with gratitude</span>
                </span>
              ) : <div />}

              <button
                onClick={() => setGratitudeSaved(true)}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition"
              >
                Save Gratitude
              </button>
            </div>
          </div>

          {/* Gentle Student Desk Stretches */}
          <div className="p-6 sm:p-7 rounded-4xl bg-white dark:bg-night-card border border-stone-200 dark:border-night-cardBorder shadow-soft space-y-4 transition-colors duration-300">
            <div className="flex items-center space-x-2 mb-1">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200/50 dark:border-amber-800/40">
                Desk De-Stress
              </span>
            </div>
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">
              4 Gentle Seated Stretches
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Long library and desk study sessions hold tension in your neck and chest.
            </p>

            <div className="space-y-3 mt-3 text-xs text-stone-700 dark:text-stone-300">
              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-night-800 border border-stone-200/80 dark:border-night-cardBorder">
                <span className="font-bold text-stone-900 dark:text-white block mb-0.5">1. Neck Tilt & Release (30s)</span>
                Gently tilt right ear toward right shoulder. Do not force. Feel the side of the neck soften. Repeat on left.
              </div>

              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-night-800 border border-stone-200/80 dark:border-night-cardBorder">
                <span className="font-bold text-stone-900 dark:text-white block mb-0.5">2. Shoulder Shrug & Drop (5 reps)</span>
                Inhale shoulders all the way to ears. On a sharp exhale through your mouth, drop them completely.
              </div>

              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-night-800 border border-stone-200/80 dark:border-night-cardBorder">
                <span className="font-bold text-stone-900 dark:text-white block mb-0.5">3. Seated Heart Opener</span>
                Clasp hands behind your lower back, gently draw shoulder blades together, and look slightly toward the ceiling.
              </div>

              <div className="p-3 rounded-2xl bg-stone-50 dark:bg-night-800 border border-stone-200/80 dark:border-night-cardBorder">
                <span className="font-bold text-stone-900 dark:text-white block mb-0.5">4. Wrist & Finger Release</span>
                Roll wrists clockwise 10 times, shake out fingers gently like sprinkling water.
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
