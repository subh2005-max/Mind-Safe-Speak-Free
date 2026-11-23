import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Send,
  Flag,
  Users,
  Info,
  Shield,
  HelpCircle,
  Sparkles,
  Phone,
  Heart,
  CornerDownRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INITIAL_ROOMS } from '../data/mockData';
import RoomEnvironment from '../components/chat/RoomEnvironment';
import CompanionAvatar from '../components/mascot/CompanionAvatar';

export default function CommunityRoomPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const {
    user,
    roomMessages,
    sendRoomMessage,
    openReportModal,
    setIsEmergencyModalOpen,
    setIsGuidelinesModalOpen,
    theme
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [isTypingPeer, setIsTypingPeer] = useState(false);
  const messagesEndRef = useRef(null);

  // Find room configuration
  const room = INITIAL_ROOMS.find((r) => r.id === roomId) || INITIAL_ROOMS[0];
  const isDark = room.darkCard || theme === 'dark';

  const messages = roomMessages[room.id] || [];

  // Scroll to bottom when messages update
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTypingPeer]);

  // Handle message send
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    sendRoomMessage(room.id, inputMessage);
    setInputMessage('');

    // Trigger gentle typing indicator from a peer after 1.5s
    setTimeout(() => {
      setIsTypingPeer(true);
      setTimeout(() => {
        setIsTypingPeer(false);
      }, 2500);
    }, 1500);
  };

  return (
    <div className={`relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden ${
      isDark ? 'text-white' : 'text-stone-800'
    }`}>
      {/* Immersive SVG / CSS Thematic Background */}
      <RoomEnvironment theme={room.theme} />

      {/* Foreground Content Container */}
      <div className="relative z-10 max-w-4xl w-full mx-auto flex-1 flex flex-col px-3 sm:px-6 py-4">
        
        {/* Room Header Card */}
        <div className={`p-4 sm:p-5 rounded-3xl border mb-4 backdrop-blur-md transition-all shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
          isDark
            ? 'bg-slate-900/80 border-slate-700/80 text-white'
            : 'bg-white/85 border-amber-900/10 text-stone-800'
        }`}>
          {/* Back button & Room Meta */}
          <div className="flex items-center space-x-3">
            <Link
              to="/"
              className={`p-2 rounded-2xl transition ${
                isDark ? 'hover:bg-white/10 text-slate-300' : 'hover:bg-stone-100 text-stone-600'
              }`}
              title="Return to Sanctuary"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>

            <div>
              <div className="flex items-center space-x-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                  isDark ? 'bg-indigo-900/80 text-indigo-200 border-indigo-700' : room.badgeBg
                }`}>
                  {room.subtitle}
                </span>
                <span className={`flex items-center space-x-1 text-xs ${
                  isDark ? 'text-slate-400' : 'text-stone-500'
                }`}>
                  <Users className="w-3.5 h-3.5" />
                  <span>{room.activeParticipants} peers present</span>
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                {room.title}
              </h1>
              <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
                {room.detailedTopic}
              </p>
            </div>
          </div>

          {/* Quick Header Actions: Help & Emergency */}
          <div className="flex items-center space-x-2 self-end sm:self-auto">
            <button
              onClick={() => setIsGuidelinesModalOpen(true)}
              className={`p-2 rounded-xl text-xs flex items-center space-x-1 transition border ${
                isDark
                  ? 'border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200'
                  : 'border-stone-200 bg-white/80 hover:bg-stone-100 text-stone-700'
              }`}
              title="Room Guidelines"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden md:inline">Rules</span>
            </button>

            <button
              onClick={() => setIsEmergencyModalOpen(true)}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition"
              title="Crisis Support"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Emergency Help</span>
            </button>
          </div>
        </div>

        {/* Prototype Local Notice Banner */}
        <div className={`px-4 py-2 rounded-2xl mb-3 text-xs flex items-center justify-between border ${
          isDark
            ? 'bg-indigo-950/50 border-indigo-900/60 text-indigo-200'
            : 'bg-amber-50/70 border-amber-200/60 text-amber-900'
        }`}>
          <span className="flex items-center space-x-1.5">
            <Shield className="w-3.5 h-3.5" />
            <span>
              <strong>Safe Prototype Notice:</strong> Your identity is strictly anonymous ({user.alias}). Messages remain inside your local browser.
            </span>
          </span>
          <button
            onClick={() => setIsGuidelinesModalOpen(true)}
            className="underline font-semibold text-[11px] ml-2 flex-shrink-0"
          >
            Safety Pledge
          </button>
        </div>

        {/* Chat Messages Stream Area */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 max-h-[58vh] sm:max-h-[62vh] pb-4">
          {messages.map((msg) => {
            const isMe = msg.isMe || msg.sender === user.alias;
            return (
              <div
                key={msg.id}
                className={`flex flex-col group ${isMe ? 'items-end' : 'items-start'} animate-fadeIn`}
              >
                {/* Sender Header */}
                <div className={`flex items-center space-x-2 mb-1 px-1 text-[11px] ${
                  isDark ? 'text-slate-400' : 'text-stone-500'
                }`}>
                  {!isMe && (
                    <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center bg-white/20">
                      <CompanionAvatar companion={msg.companion || 'otter'} size="xs" />
                    </div>
                  )}
                  <span className={`font-bold ${isMe ? 'text-amber-500' : isDark ? 'text-slate-200' : 'text-stone-700'}`}>
                    {isMe ? `${user.alias} (You)` : msg.sender}
                  </span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>

                  {/* Report Button on Peer Messages */}
                  {!isMe && (
                    <button
                      onClick={() => openReportModal({ ...msg, roomId: room.id })}
                      className="opacity-0 group-hover:opacity-100 hover:text-rose-500 transition-opacity ml-2 p-1"
                      title="Report message"
                    >
                      <Flag className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-3.5 sm:p-4 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-xs relative transition-all ${
                    isMe
                      ? isDark
                        ? 'bg-amber-400 text-slate-950 font-medium rounded-tr-xs'
                        : 'bg-stone-900 text-white rounded-tr-xs'
                      : isDark
                        ? 'bg-slate-800/90 text-slate-100 border border-slate-700/80 rounded-tl-xs backdrop-blur-sm'
                        : 'bg-white/95 text-stone-800 border border-stone-200/80 rounded-tl-xs backdrop-blur-sm shadow-soft'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator Simulation */}
          {isTypingPeer && (
            <div className="flex items-center space-x-2 text-xs italic opacity-75 animate-pulse pl-2">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
              <span className={isDark ? 'text-slate-400' : 'text-stone-500'}>
                A peer is writing gently...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Bar */}
        <div className="mt-2 pt-2">
          <form
            onSubmit={handleSendMessage}
            className={`p-2 rounded-3xl border shadow-soft-lg flex items-center space-x-2 backdrop-blur-xl transition ${
              isDark
                ? 'bg-slate-900/90 border-slate-700'
                : 'bg-white/90 border-amber-900/10'
            }`}
          >
            <div className="pl-3 hidden sm:flex items-center">
              <CompanionAvatar companion={user.companion} size="xs" />
            </div>

            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Share thoughts in ${room.title} anonymously...`}
              className={`flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm focus:outline-none ${
                isDark
                  ? 'text-white placeholder-slate-400'
                  : 'text-stone-800 placeholder-stone-400'
              }`}
            />

            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className={`p-3 rounded-2xl font-bold transition flex items-center justify-center ${
                inputMessage.trim()
                  ? isDark
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md'
                    : 'bg-stone-900 hover:bg-amber-700 text-white shadow-md'
                  : 'opacity-40 cursor-not-allowed text-stone-400'
              }`}
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <p className={`text-[10px] text-center mt-2 ${
            isDark ? 'text-slate-400' : 'text-stone-400'
          }`}>
            Press Enter to post anonymously • Respect student dignity • Zero clinical advice
          </p>
        </div>

      </div>
    </div>
  );
}
