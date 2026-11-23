import React, { useState } from 'react';
import { Flag, X, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ReportModal() {
  const { reportTarget, closeReportModal, submitReport } = useApp();
  const [selectedReason, setSelectedReason] = useState('harassment');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!reportTarget) return null;

  const reasons = [
    { id: 'harassment', label: 'Harassment or personal attack' },
    { id: 'self-harm', label: 'Concerning self-harm or crisis content' },
    { id: 'pii', label: 'Sharing private personal info (doxxing)' },
    { id: 'spam', label: 'Spam, advertising, or trolling' },
    { id: 'inappropriate', label: 'Other violation of community guidelines' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    submitReport({ reason: selectedReason, details });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      closeReportModal();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-night-800 rounded-3xl shadow-soft-xl border border-stone-200 dark:border-night-cardBorder overflow-hidden transition-colors">
        {/* Header */}
        <div className="p-5 bg-stone-50 dark:bg-night-750 border-b border-stone-100 dark:border-night-cardBorder flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
              <Flag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 dark:text-white text-base">Report Inappropriate Message</h3>
              <p className="text-xs text-stone-500 dark:text-night-muted">Keep our anonymous sanctuary safe and kind</p>
            </div>
          </div>
          <button
            onClick={closeReportModal}
            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-white rounded-full hover:bg-stone-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="font-bold text-stone-900 dark:text-white text-lg">Thank You for Your Report</h4>
            <p className="text-xs text-stone-600 dark:text-night-muted max-w-xs mx-auto leading-relaxed">
              In this prototype, this message has been logged for simulated moderation review. In a live system, trained student community moderators would review flagged content.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
            {/* Target Message Preview */}
            <div className="p-3.5 rounded-2xl bg-stone-100/80 dark:bg-night-700/60 border border-stone-200 dark:border-night-cardBorder">
              <span className="text-[11px] font-semibold text-stone-500 dark:text-night-muted block mb-1">
                Reported message from <strong className="text-stone-800 dark:text-white">{reportTarget.sender}</strong>:
              </span>
              <p className="text-stone-700 dark:text-night-text italic text-xs line-clamp-3">
                "{reportTarget.text}"
              </p>
            </div>

            {/* Reasons */}
            <div>
              <label className="font-bold text-stone-800 dark:text-white block mb-2">Why are you reporting this message?</label>
              <div className="space-y-2">
                {reasons.map((r) => (
                  <label
                    key={r.id}
                    className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition ${
                      selectedReason === r.id
                        ? 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/30 text-stone-900 dark:text-white font-medium'
                        : 'border-stone-200 dark:border-night-cardBorder hover:bg-stone-50 dark:hover:bg-night-700/60 text-stone-700 dark:text-night-text'
                    }`}
                  >
                    <input
                      type="radio"
                      name="reportReason"
                      value={r.id}
                      checked={selectedReason === r.id}
                      onChange={() => setSelectedReason(r.id)}
                      className="text-rose-600 focus:ring-rose-500"
                    />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <label className="font-bold text-stone-800 dark:text-white block mb-1">Additional context (Optional):</label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Help us understand the issue..."
                rows={3}
                className="w-full p-3 rounded-2xl border border-stone-200 dark:border-night-cardBorder bg-white dark:bg-night-900 text-stone-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400"
              />
            </div>

            {/* Disclaimer */}
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 text-[11px] leading-relaxed border border-amber-200/60 dark:border-amber-900/40">
              <strong>Prototype Notice:</strong> This is a frontend demonstration. Reports are stored locally in your browser and not sent to live external moderators.
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={closeReportModal}
                className="px-4 py-2 rounded-xl text-stone-600 dark:text-night-muted hover:bg-stone-100 dark:hover:bg-white/10 font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
