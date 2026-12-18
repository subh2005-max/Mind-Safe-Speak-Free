import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  generateAnonymousAlias,
  INITIAL_ROOMS,
  INITIAL_ROOM_MESSAGES,
  INITIAL_JOURNAL_ENTRIES,
  CRISIS_KEYWORDS,
  MOOD_RESPONSES
} from '../data/mockData';
import { apiClient, getAuthToken, setAuthToken } from '../services/api';

const AppContext = createContext(null);

const STORAGE_KEY = 'mindsafe_speakfree_v1';
const THEME_KEY = 'mindsafe_theme_v1';

export const AppProvider = ({ children }) => {
  // Theme state: checks localStorage, fallback to system preference
  const [theme, setThemeState] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (e) {
      console.warn('Could not read theme', e);
    }
    return 'light';
  });

  // Apply dark class to <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      console.warn('Could not save theme', e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme) => {
    if (newTheme === 'dark' || newTheme === 'light') {
      setThemeState(newTheme);
    }
  };

  // Load initial state from LocalStorage or seed defaults
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }

    return {
      user: {
        email: '',
        alias: generateAnonymousAlias(),
        companion: 'otter',
        isOnboarded: false,
        joinedAt: new Date().toLocaleDateString()
      },
      currentMood: null,
      currentMoodNote: '',
      moodHistory: [
        {
          id: 'seed-mood-1',
          mood: 'okay',
          note: 'Surviving midterm week. Looking forward to breathing tonight.',
          date: 'Yesterday, 8:30 PM',
          timestamp: Date.now() - 86400000
        }
      ],
      roomMessages: INITIAL_ROOM_MESSAGES,
      aiMessages: [
        {
          id: 'ai-init',
          sender: 'mellow',
          text: "Hi there! I'm Mellow, your peer-support wellness companion. I'm here to listen, offer gentle grounding, or just sit quietly with you. How are you holding up today?",
          timestamp: 'Just now'
        }
      ],
      journalEntries: INITIAL_JOURNAL_ENTRIES,
      reportedMessages: []
    };
  });

  // Modal and toast states
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);
  const [isGuidelinesModalOpen, setIsGuidelinesModalOpen] = useState(false);
  const [reportTarget, setReportTarget] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [remoteConfig, setRemoteConfig] = useState(null);

  // Fetch remote config (helplines, feature flags, rule versions) with safe bundled fallback
  useEffect(() => {
    apiClient
      .getConfig()
      .then((res) => {
        if (res?.data) setRemoteConfig(res.data);
      })
      .catch(() => {
        // Offline / backend not running: keep bundled fallback data
      });
  }, []);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not write to localStorage', e);
    }
  }, [state]);

  const showToast = (message, type = 'info') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Onboarding completion
  const completeOnboarding = ({ email, alias, companion }) => {
    setState(prev => ({
      ...prev,
      user: {
        ...prev.user,
        email: email.trim(),
        alias: alias || prev.user.alias,
        companion: companion || 'otter',
        isOnboarded: true
      }
    }));
    showToast(`Welcome to your safe sanctuary, ${alias}!`, 'success');
  };

  // Regenerate anonymous alias (uses backend /v1/alias/suggest when reachable)
  const regenerateAlias = async () => {
    let newAlias = generateAnonymousAlias();
    try {
      const res = await apiClient.suggestAlias();
      if (res?.data?.alias) {
        newAlias = res.data.alias;
      }
    } catch {
      // Fallback to local generator when offline
    }
    setState(prev => ({
      ...prev,
      user: {
        ...prev.user,
        alias: newAlias
      }
    }));
    showToast(`New anonymous alias generated: ${newAlias}`, 'info');
    return newAlias;
  };

  // Update companion
  const setCompanion = (companionId) => {
    setState(prev => ({
      ...prev,
      user: {
        ...prev.user,
        companion: companionId
      }
    }));
    showToast('Your companion guide has been updated.', 'success');
  };

  // Mood Check-in
  const updateMood = (mood, note = '') => {
    const newEntry = {
      id: `mood-${Date.now()}`,
      mood,
      note: note.trim(),
      date: 'Just now',
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      currentMood: mood,
      currentMoodNote: note.trim(),
      moodHistory: [newEntry, ...prev.moodHistory.slice(0, 19)]
    }));

    showToast('Mood check-in recorded. Thank you for checking in with yourself.', 'success');
  };

  // Send message to Community Room
  const sendRoomMessage = async (roomId, text) => {
    if (!text || !text.trim()) return;
    const trimmed = text.trim();
    const clientMsgId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : undefined;

    if (getAuthToken()) {
      try {
        const res = await apiClient.postRoomMessage(roomId, trimmed, clientMsgId);
        const saved = res?.data?.message;
        if (res?.data?.heldForReview) {
          showToast('Your message is held for a quick safety review before appearing.', 'info');
          return;
        }
        if (saved) {
          setState(prev => {
            const roomMsgs = prev.roomMessages[roomId] || [];
            return {
              ...prev,
              roomMessages: {
                ...prev.roomMessages,
                [roomId]: [
                  ...roomMsgs,
                  {
                    id: saved.id,
                    sender: saved.sender_alias || state.user.alias,
                    companion: saved.sender_mascot || state.user.companion,
                    text: saved.content || trimmed,
                    timestamp: 'Just now',
                    isMe: true,
                    likes: 0
                  }
                ]
              }
            };
          });
          return;
        }
      } catch (err) {
        if (err?.code === 'CRISIS_INTERVENTION_ACTIVE') {
          setIsCrisisModalOpen(true);
          return;
        }
        if (err?.code === 'GUIDELINES_REQUIRED') {
          setIsGuidelinesModalOpen(true);
          showToast(err.message, 'info');
          return;
        }
        if (err?.code === 'MUTED' || err?.code === 'MESSAGE_BLOCKED' || err?.code === 'RATE_LIMITED') {
          showToast(err.message, 'error');
          return;
        }
        // If backend is unreachable, fall through to local prototype behavior
      }
    }

    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: state.user.alias,
      companion: state.user.companion,
      text: trimmed,
      timestamp: 'Just now',
      isMe: true,
      likes: 0
    };

    setState(prev => {
      const roomMsgs = prev.roomMessages[roomId] || [];
      return {
        ...prev,
        roomMessages: {
          ...prev.roomMessages,
          [roomId]: [...roomMsgs, newMessage]
        }
      };
    });

    // Optional simulated gentle peer reply after a brief moment if first user message
    setTimeout(() => {
      const randomReplies = [
        "Sending you warmth from across campus.",
        "Thank you for sharing this. We're right here with you.",
        "Take a slow breath, fellow student. You are not alone in this.",
        "It takes courage to say that out loud. Rest easy tonight."
      ];
      const randomReply = randomReplies[Math.floor(Math.random() * randomReplies.length)];
      const randomSender = generateAnonymousAlias();

      setState(prev => {
        const current = prev.roomMessages[roomId] || [];
        return {
          ...prev,
          roomMessages: {
            ...prev.roomMessages,
            [roomId]: [
              ...current,
              {
                id: `peer-${Date.now()}`,
                sender: randomSender,
                companion: ['otter', 'bunny', 'elephant'][Math.floor(Math.random() * 3)],
                text: randomReply,
                timestamp: 'Just now',
                isMe: false,
                likes: 1
              }
            ]
          }
        };
      });
    }, 4000);
  };

  // Reporting moderation flow
  const openReportModal = (messageTarget) => {
    setReportTarget(messageTarget);
  };

  const closeReportModal = () => {
    setReportTarget(null);
  };

  const submitReport = async ({ reason, details }) => {
    if (!reportTarget) return;

    if (getAuthToken() && /^[0-9a-f-]{36}$/i.test(String(reportTarget.id))) {
      try {
        await apiClient.reportMessage(reportTarget.id, reason, details);
      } catch (err) {
        showToast(err?.message || 'Could not submit report.', 'error');
        closeReportModal();
        return;
      }
    }

    const reportRecord = {
      id: `report-${Date.now()}`,
      messageId: reportTarget.id,
      sender: reportTarget.sender,
      text: reportTarget.text,
      roomId: reportTarget.roomId || 'room',
      reason,
      details,
      timestamp: new Date().toISOString()
    };

    setState(prev => ({
      ...prev,
      reportedMessages: [...prev.reportedMessages, reportRecord]
    }));

    closeReportModal();
    showToast('Report received. Prototype moderation notice: This message has been flagged for simulated review.', 'info');
  };

  // AI Companion messaging & Crisis Safety Flow
  const sendAIMessage = async (text) => {
    if (!text || !text.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: 'Just now'
    };

    setState(prev => ({
      ...prev,
      aiMessages: [...prev.aiMessages, userMsg]
    }));

    const lower = text.toLowerCase();

    // FIXED-RULE SAFETY DETECTION ENGINE
    const isCrisis = CRISIS_KEYWORDS.some(kw => lower.includes(kw));

    if (isCrisis) {
      // Priority Crisis Safety Interruption
      setTimeout(() => {
        const safetyReply = {
          id: `ai-${Date.now()}`,
          sender: 'mellow',
          isCrisisTrigger: true,
          text: "I hear how much pain you are carrying right now, and I want you to be safe. Please know you do not have to carry this alone. I have opened our emergency and crisis support resources. Please reach out to someone who can help right away.",
          timestamp: 'Just now'
        };

        setState(prev => ({
          ...prev,
          aiMessages: [...prev.aiMessages, safetyReply]
        }));

        setIsCrisisModalOpen(true);
      }, 500);

      return;
    }

    // Use backend /v1/companion/chat when authenticated
    if (getAuthToken()) {
      try {
        const companionKey = ['mellow', 'clover', 'juno'].includes(state.user.companion)
          ? state.user.companion
          : 'mellow';
        const recentContext = state.aiMessages.slice(-10).map((m) => ({
          role: m.sender === 'user' ? 'user' : 'companion',
          text: m.text
        }));
        const res = await apiClient.chatWithCompanion({
          companion: companionKey,
          message: text.trim(),
          context: recentContext
        });

        if (res?.crisis) {
          setIsCrisisModalOpen(true);
          return;
        }

        const aiReply = {
          id: `ai-${Date.now()}`,
          sender: 'mellow',
          text: res.reply || res.data?.reply,
          tool: res.tool || res.data?.tool || null,
          timestamp: 'Just now'
        };

        setState(prev => ({
          ...prev,
          aiMessages: [...prev.aiMessages, aiReply]
        }));
        return;
      } catch {
        // Fall through to local fallback response
      }
    }

    // Contextual Empathetic Response Generation (Frontend Simulation)
    setTimeout(() => {
      let aiText = "I hear you, and what you're feeling right now is completely valid. Would you like to unpack that a little more, or would you prefer a quick calming breath together?";

      if (lower.includes('overwhelm') || lower.includes('too much') || lower.includes('stress')) {
        aiText = "When everything piles up at once, your mind tries to solve ten problems simultaneously. Let's pause for a second. What is just one small thing we can set aside for tonight?";
      } else if (lower.includes('breath') || lower.includes('calm') || lower.includes('relax')) {
        aiText = "I'd love to breathe with you! Check out our Calming Activities page for the visual circle, or right now: breathe in slowly through your nose for 4 seconds... hold for 4... and gently let it all go.";
      } else if (lower.includes('lonely') || lower.includes('alone') || lower.includes('nobody')) {
        aiText = "College can feel surprisingly isolating, even when surrounded by hundreds of peers. Feeling lonely doesn't mean you're unlovable. Our Campfire Night room has students sitting by the warm embers right now if you'd like company.";
      } else if (lower.includes('exam') || lower.includes('deadline') || lower.includes('grade') || lower.includes('fail') || lower.includes('study')) {
        aiText = "Academic pressure can feel so crushing. Please remind yourself that your worth as a human is not defined by test scores or deadlines. You are doing your best with the energy you have today.";
      } else if (lower.includes('sleep') || lower.includes('tired') || lower.includes('exhausted') || lower.includes('night')) {
        aiText = "Rest is not a reward you have to earn; it is a fundamental human need. If sleep feels elusive, try writing your thoughts into our Private Journal to release them from your mind.";
      } else if (lower.includes('don\'t know') || lower.includes('confused') || lower.includes('numb')) {
        aiText = "It is completely okay not to have the exact words or labels for what you are experiencing. Just being aware of the blur is a gentle first step. I'm right here with you.";
      } else if (lower.includes('thank')) {
        aiText = "You are so welcome! Taking time to pause and care for your mind is something to be proud of. I'm always floating nearby whenever you need a safe corner.";
      }

      const aiReply = {
        id: `ai-${Date.now()}`,
        sender: 'mellow',
        text: aiText,
        timestamp: 'Just now'
      };

      setState(prev => ({
        ...prev,
        aiMessages: [...prev.aiMessages, aiReply]
      }));
    }, 750);
  };

  const resetAIConversation = () => {
    setState(prev => ({
      ...prev,
      aiMessages: [
        {
          id: `ai-init-${Date.now()}`,
          sender: 'mellow',
          text: "Fresh breath, fresh start! I'm right here with you. What's on your mind today?",
          timestamp: 'Just now'
        }
      ]
    }));
    showToast('Companion conversation refreshed.', 'info');
  };

  // Journal Management
  const saveJournalEntry = ({ title, content, mood, promptUsed }) => {
    const newEntry = {
      id: `entry-${Date.now()}`,
      title: title.trim() || 'Untitled Reflection',
      content: content.trim(),
      mood: mood || state.currentMood || 'calm',
      promptUsed: promptUsed || '',
      createdAt: 'Just now',
      updatedAt: 'Just now'
    };

    setState(prev => ({
      ...prev,
      journalEntries: [newEntry, ...prev.journalEntries]
    }));

    showToast('Journal entry saved locally to your device.', 'success');
  };

  const updateJournalEntry = (id, updatedFields) => {
    setState(prev => ({
      ...prev,
      journalEntries: prev.journalEntries.map(entry =>
        entry.id === id
          ? { ...entry, ...updatedFields, updatedAt: 'Just now (edited)' }
          : entry
      )
    }));
    showToast('Journal entry updated.', 'success');
  };

  const deleteJournalEntry = (id) => {
    setState(prev => ({
      ...prev,
      journalEntries: prev.journalEntries.filter(entry => entry.id !== id)
    }));
    showToast('Journal entry deleted.', 'info');
  };

  // Reset / Clear Data
  const clearAllLocalData = async () => {
    if (getAuthToken()) {
      try {
        await apiClient.deleteAccount();
      } catch {
        // Continue local cleanup even if offline
      }
      setAuthToken(null);
    }
    localStorage.removeItem(STORAGE_KEY);
    setState({
      user: {
        email: '',
        alias: generateAnonymousAlias(),
        companion: 'otter',
        isOnboarded: false,
        joinedAt: new Date().toLocaleDateString()
      },
      currentMood: null,
      currentMoodNote: '',
      moodHistory: [],
      roomMessages: INITIAL_ROOM_MESSAGES,
      aiMessages: [
        {
          id: 'ai-init-fresh',
          sender: 'mellow',
          text: "Hi there! I'm Mellow. How are you holding up today?",
          timestamp: 'Just now'
        }
      ],
      journalEntries: [],
      reportedMessages: []
    });
    showToast('All local prototype data cleared successfully.', 'info');
  };

  const signOut = () => {
    setState(prev => ({
      ...prev,
      user: {
        ...prev.user,
        isOnboarded: false
      }
    }));
    showToast('Signed out of prototype session.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        completeOnboarding,
        regenerateAlias,
        setCompanion,
        updateMood,
        sendRoomMessage,
        openReportModal,
        closeReportModal,
        reportTarget,
        submitReport,
        sendAIMessage,
        resetAIConversation,
        saveJournalEntry,
        updateJournalEntry,
        deleteJournalEntry,
        clearAllLocalData,
        signOut,
        // Theme
        theme,
        toggleTheme,
        setTheme,
        // Modals
        isEmergencyModalOpen,
        setIsEmergencyModalOpen,
        isCrisisModalOpen,
        setIsCrisisModalOpen,
        isGuidelinesModalOpen,
        setIsGuidelinesModalOpen,
        toastMessage,
        showToast,
        remoteConfig
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
