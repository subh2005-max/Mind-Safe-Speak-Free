import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  RotateCcw,
  ShieldAlert,
  Heart,
  Bot,
  AlertTriangle,
  Info,
  Phone
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AI_SUGGESTED_STARTERS, COMPANIONS } from '../data/mockData';
import MellowMascot from '../components/mascot/MellowMascot';
import CompanionAvatar from '../components/mascot/CompanionAvatar';

export default function AICompanionPage() {
  const {
    user,
    aiMessages,
    sendAIMessage,
    resetAIConversation,
    setIsEmergencyModalOpen,
    setIsCrisisModalOpen
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const companionObj = COMPANIONS.find((c) => c.id === user.companion) || COMPANIONS[0];

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, isTyping]);

  const handleSend = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    setInputText('');
    setIsTyping(true);

    await sendAIMessage(text);

    setTimeout(() => {
      setIsTyping(false);
    }, 850);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-3 sm:px-6 py-6 flex-1 flex flex-col justify-between animate-fadeIn">
      
      {/* Header Bar */}
      <div className="bg-white/90 dark:bg-night-card backdrop-blur-md p-5 rounded-4xl border border-amber-900/10 dark:border-night-cardBorder shadow-soft mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors duration-300">
        <div className="flex items-center space-x-3.5">
          <MellowMascot state="listening" size="md" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800/40">
                AI Companion Guide
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400">Non-Clinical Peer Support</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-0.5">
              Talk to Mellow
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2 self-end sm:self-auto">
          <button
            onClick={resetAIConversation}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-night-cardBorder bg-stone-50 dark:bg-night-800 hover:bg-stone-100 dark:hover:bg-night-700 text-stone-600 dark:text-stone-300 text-xs font-semibold transition"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Fresh Start</span>
          </button>

          <button
            onClick={() => setIsEmergencyModalOpen(true)}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 text-xs font-bold transition"
            title="Crisis numbers"
          >
            <Phone className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            <span>Crisis Help</span>
          </button>
        </div>
      </div>

      {/* Clear AI Disclaimer & Safety Banner */}
      <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 mb-4 text-xs text-stone-700 dark:text-stone-300 flex items-start space-x-2.5 transition-colors duration-300">
        <Bot className="w-4 h-4 text-amber-700 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-amber-950 dark:text-amber-200 font-bold">AI Companion Transparency:</strong>
          Mellow is an AI wellness assistant simulating peer support. Mellow does <strong>not provide medical diagnosis, therapy, or prescriptions</strong>. If you are experiencing thoughts of self-harm, our automated safety guardrail immediately triggers verified emergency services.
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 overflow-y-auto space-y-4 max-h-[52vh] sm:max-h-[56vh] pr-1 pb-4">
        {aiMessages.map((msg) => {
          const isMellow = msg.sender === 'mellow';
          return (
            <div
              key={msg.id}
              className={`flex flex-col group ${isMellow ? 'items-start' : 'items-end'} animate-fadeIn`}
            >
              {/* Sender label */}
              <div className="flex items-center space-x-1.5 mb-1 text-[11px] text-stone-500 dark:text-stone-400 px-1">
                {isMellow && <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
                <span className="font-bold">{isMellow ? 'Mellow' : user.alias}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Chat Bubble */}
              <div
                className={`max-w-[85%] sm:max-w-[78%] p-4 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-xs transition-colors duration-200 ${
                  msg.isCrisisTrigger
                    ? 'bg-rose-50 dark:bg-rose-950/80 border-2 border-rose-300 dark:border-rose-700 text-rose-950 dark:text-rose-100 font-medium'
                    : isMellow
                    ? 'bg-white dark:bg-night-card text-stone-800 dark:text-slate-100 border border-amber-900/10 dark:border-night-cardBorder shadow-soft rounded-tl-xs'
                    : 'bg-amber-600 dark:bg-amber-500 text-white dark:text-slate-950 rounded-tr-xs shadow-sm font-medium'
                }`}
              >
                {msg.isCrisisTrigger && (
                  <div className="flex items-center space-x-2 text-rose-700 dark:text-rose-300 font-bold text-xs mb-2">
                    <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                    <span>Safety Priority Notice</span>
                  </div>
                )}

                <p className="whitespace-pre-wrap">{msg.text}</p>

                {msg.isCrisisTrigger && (
                  <button
                    onClick={() => setIsCrisisModalOpen(true)}
                    className="mt-3 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Open Crisis Support Hub</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center space-x-2 text-xs text-stone-400 dark:text-stone-400 italic pl-3 animate-pulse">
            <MellowMascot state="listening" size="sm" />
            <span>Mellow is listening and reflecting...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Starters */}
      <div className="my-2.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-400 block mb-1.5">
          Suggested Conversation Starters:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {AI_SUGGESTED_STARTERS.map((starter, i) => (
            <button
              key={i}
              onClick={() => handleSend(starter)}
              className="text-xs px-3 py-1.5 rounded-full bg-stone-100 dark:bg-night-800 hover:bg-amber-100 dark:hover:bg-night-700 hover:text-amber-900 dark:hover:text-amber-200 text-stone-700 dark:text-stone-300 border border-stone-200/80 dark:border-night-cardBorder transition-colors shadow-2xs"
            >
              {starter}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <div className="mt-2">
        <form
          onSubmit={handleSubmit}
          className="p-2 rounded-3xl bg-white dark:bg-night-card border border-amber-900/10 dark:border-night-cardBorder shadow-soft-lg flex items-center space-x-2 transition-colors duration-200"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Talk with Mellow about whatever is on your mind..."
            className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-stone-800 dark:text-slate-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className={`p-3 rounded-2xl font-bold transition flex items-center justify-center ${
              inputText.trim() && !isTyping
                ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md'
                : 'opacity-40 cursor-not-allowed bg-stone-100 dark:bg-night-800 text-stone-400'
            }`}
            title="Send to Mellow"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[10px] text-center text-stone-400 dark:text-stone-500 mt-2">
          Mellow listens empathetically • Not a medical therapist • Simulated prototype responses
        </p>
      </div>

    </div>
  );
}
