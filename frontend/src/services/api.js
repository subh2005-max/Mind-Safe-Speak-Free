const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'mindsafe_access_token';

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || null;
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export class ApiError extends Error {
  constructor(message, { status, code, requestId, resources } = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.requestId = requestId;
    this.resources = resources;
  }
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(
      payload.detail || payload.message || 'Request failed',
      {
        status: response.status,
        code: payload.code || 'UNKNOWN_ERROR',
        requestId: payload.request_id || payload.requestId,
        resources: payload.resources
      }
    );
  }

  return payload;
}

export const apiClient = {
  getHealth: () => request('/health'),
  getConfig: () => request('/v1/config'),
  suggestAlias: () => request('/v1/alias/suggest'),
  sendVerification: (email) =>
    request('/v1/auth/send-verification', {
      method: 'POST',
      body: JSON.stringify({ email })
    }),
  verifyVerification: (email, token) =>
    request('/v1/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ email, token })
    }),
  createProfile: (body) =>
    request('/v1/profile', {
      method: 'POST',
      body: JSON.stringify(body)
    }),
  acceptGuidelines: (version = '1.0.0') =>
    request('/v1/guidelines/accept', {
      method: 'POST',
      body: JSON.stringify({ version })
    }),
  getRooms: () => request('/v1/rooms'),
  getRoomMessages: (roomId, limit = 50, before) => {
    const params = new URLSearchParams({ limit: String(limit) });
    if (before) params.set('before', before);
    return request(`/v1/rooms/${encodeURIComponent(roomId)}/messages?${params.toString()}`);
  },
  postRoomMessage: (roomId, content, clientMsgId) =>
    request(`/v1/rooms/${encodeURIComponent(roomId)}/messages`, {
      method: 'POST',
      body: JSON.stringify({
        content,
        client_msg_id: clientMsgId || crypto.randomUUID()
      })
    }),
  reportMessage: (messageId, reason, details) =>
    request(`/v1/messages/${encodeURIComponent(messageId)}/report`, {
      method: 'POST',
      body: JSON.stringify({ reason, details })
    }),
  chatWithCompanion: ({ companion, message, context }) =>
    request('/v1/companion/chat', {
      method: 'POST',
      body: JSON.stringify({ companion, message, context })
    }),
  triggerCrisisAlert: ({ confirmed = true, consent_location = false, lat, lng }) =>
    request('/v1/crisis/alert', {
      method: 'POST',
      body: JSON.stringify({ confirmed, consent_location, lat, lng })
    }),
  deleteAccount: () =>
    request('/v1/me', {
      method: 'DELETE'
    })
};
